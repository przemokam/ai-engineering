// Fixtures for the refusal of a commit on main in .githooks/pre-commit. Each
// case makes a real commit in a throwaway repository that uses this hook.

import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { afterAll, describe, expect, it } from 'vitest'

const HOOKS = join(process.cwd(), '.githooks')
const temps: string[] = []

// Git exports GIT_DIR and friends into the hooks it runs, and they outrank
// `git -C <dir>`: without this the commits below could land in the REAL repository.
const ENV: NodeJS.ProcessEnv = { ...process.env }
for (const name of Object.keys(ENV)) {
  if (name.startsWith('GIT_')) delete ENV[name]
}
ENV.GIT_CONFIG_GLOBAL = '/dev/null'
ENV.GIT_CONFIG_NOSYSTEM = '1'

function newRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'pre-commit-'))
  temps.push(dir)
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', stdio: 'pipe', env: ENV })
  git('init', '--quiet', '--initial-branch', 'main')
  git('config', 'user.email', 'test@example.com')
  git('config', 'user.name', 'test')
  git('config', 'core.hooksPath', HOOKS)
  const commit = (text: string) => {
    writeFileSync(join(dir, 'note.md'), text)
    git('add', 'note.md')
    return spawnSync('git', ['-C', dir, 'commit', '--quiet', '-m', 'x'], { encoding: 'utf8', env: ENV })
  }
  return { git, commit }
}

afterAll(() => {
  for (const dir of temps) rmSync(dir, { recursive: true, force: true })
})

describe('.githooks/pre-commit', { timeout: 30_000 }, () => {
  it('lets the first commit through, then refuses main and names the way forward', () => {
    const { git, commit } = newRepo()
    expect(commit('one\n').status).toBe(0)

    const refused = commit('two\n')
    expect(refused.status).toBe(1)
    expect(refused.stderr).toContain('git switch -c')

    git('switch', '--quiet', '-c', 'feat/two')
    expect(commit('two\n').status).toBe(0)
  })

  it('lets a merge into main through, also after a conflict', () => {
    const { git, commit } = newRepo()
    commit('one\n')
    git('switch', '--quiet', '-c', 'feat/a')
    commit('a\n')
    git('switch', '--quiet', '-c', 'feat/b', 'main')
    commit('b\n')
    git('switch', '--quiet', 'main')
    git('merge', '--quiet', '--no-ff', '-m', 'merge a', 'feat/a')
    expect(() => git('merge', '--quiet', 'feat/b')).toThrow()
    expect(commit('a and b\n').status).toBe(0)
  })
})
