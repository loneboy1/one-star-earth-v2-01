# One-Star Reviews of Planet Earth — v2

**One star. Beautiful planet, broken thermostat: freezing in January, boiling in July, and the landlord lives 93 million miles away.**

A deterministic TypeScript program (Node 22, zero dependencies) that scores
original one-line 1-star reviews of Planet Earth, picks the winner by
deterministic argmax, and writes it to `output/entry.txt`.

## Why v2, from zero

v1 (rank 1217/1857, bottom 35%) reviewed the planet as a badly managed
hotel: oceans rising, an eighty-year checkout, a front desk that never heard
of a refund. v2 rebuilds from zero with a different concept: the planet as
a badly maintained **rental** — a broken thermostat, a landlord 93 million
miles away, and seasons nobody services.

All 12 v1 candidate lines are spent and none is reused: no oceans rising,
no eighty-year checkout, no refund desk, no tenants paving the garden, no
monetised rain, no rent-is-your-whole-life, no host never replies, no
weekend stay ending feet first, no sunsets free with a sun that burns, no
parking costs a kidney, no manual, no subscription called breathing, no tour
promising paradise, no traffic and allergies, no five-stars-minus-four, no
plastic in the oceans, no seven billion neighbours as main characters, no
climate broken, no manager on holiday, no complaint form on fire, no
gravity and Mondays, no free trial, no tutorial, no DLC.

## How it works

Ten fresh candidate lines, each scored by hand against the brief (review
/10, specific /10, laugh /10, tight /10). The program validates every line
(single line, under 160 characters, ends with sentence punctuation, plain
ASCII), ranks by deterministic argmax — highest total, then shortest line,
then earliest index — and writes the winner to `output/entry.txt`,
verifying the write by reading the file back byte-identical.

## Run

```sh
npm start
# or: node --experimental-strip-types main.ts
```

Output: one line, under 160 characters, in `output/entry.txt`.
