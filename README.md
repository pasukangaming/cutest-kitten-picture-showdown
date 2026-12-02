# Cutest Kitten Picture Showdown

[![make.fun](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/pasukangaming/cutest-kitten-picture-showdown/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/pasukangaming/cutest-kitten-picture-showdown/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?ref=e2a089vq)

A make.fun bounty entry: one AI-generated picture of a kitten, as endearing
as possible. A tiny fluffy cream-and-ginger kitten peeking out of a vintage
teacup, just its head and two small paws over the rim, gazing up with big
round amber eyes in warm golden afternoon light.

![A tiny kitten peeking out of a vintage teacup](kitten.png)

## The picture

- **Subject:** tiny fluffy cream-and-ginger kitten, huge round amber eyes,
  sleepy and endearing, pink nose and little paws on the cup's rim
- **Story in the frame:** the kitten has claimed a floral vintage teacup on
  its saucer as its own hiding spot, on a wooden table with a few scattered
  tea leaves — a small, warm moment rather than a plain portrait
- **Light and tone:** warm golden light, soft cream tones, shallow depth of
  field, so the kitten reads at a glance and the cuteness lands instantly
- **Format:** PNG, 1024 x 683 pixels, 848,614 bytes (under the 1 MiB gate)
- **Text:** none

## Run it

```sh
node main.ts
```

`main.ts` copies the pre-drawn `kitten.png` into `$MAKEFUN_OUTPUT_DIR`
(default `/output`) as `entry.png`, checks the PNG signature and the 1 MiB
size limit first, then verifies the copy is byte-identical to the source.
It draws nothing at grade time — the picture ships in this repository,
already checked against the gate.

## Entry

- Competition: [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
- License: MIT
