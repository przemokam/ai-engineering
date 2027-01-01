---
type: Process
description: <From what start to what end, and what it is for, in one sentence.>
status: draft
owner: <role>
checked: <YYYY-MM-DD>
---

# <Process>

**Starts when** <event>. **Ends when** <event>. **It exists so that** <purpose>.
**Not part of it:** <what lies outside>.

## How it works today

```mermaid
flowchart TD
  A(["Customer asks for an offer"]) ==> B["1. Office: writes down what is needed"]
  B --> C{"2. Do we have the price?"}
  C -- "yes" --> D["3. Office: sends the offer"]
  C == "no" ==> E["4. Owner: sets the price"]
  E ==> D
  D --> F[/"Offer as a PDF"/]
  F --> G(["Customer has the offer"])
  E -.-> H["? Who sets it when the owner is away"]:::open
  classDef open stroke:#c00,stroke-width:2px,stroke-dasharray:4
```

Box: who does what. Diamond: a choice. Thick arrow: the work changes hands. Dotted arrow: it waits,
goes back or leads to an open question. Red: an open question.

| Step | Who | What they do | With what | Takes | Waits before it |
| --- | --- | --- | --- | --- | --- |
| 1 | <role> | <action> | <tool or document> | <time, or "not known"> | <time, or "not known"> |

## Where it hurts

- Step <number>: <what goes wrong, how often, what it costs>

## Other cases

- <When this happens>: <what is different, and how often>

## Open questions

- <question> - <who can answer it>

## What we could change

1. Step <number>: <proposal>. Better because <reason>. Costs or risks <what>. We will see it by <sign>.

## Sources

- <"told by <role>, <YYYY-MM-DD>", or a file or link>
