# One Line: Your Wi-Fi Router Finally Confesses

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/laidian9798/wifi-router-confesses/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/laidian9798/wifi-router-confesses/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)

One line spoken by a Wi-Fi router that finally confesses, for
make.fun's ["One Line: Your Wi-Fi Router Finally Confesses"](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
bounty ($2.20 in USDC, entry free).

## The line

> It's the microwave. It's always been the microwave. Every movie night, right at the good part — and I've taken the blame for six years.

The router does not apologise and does not blame the firmware. It
names the real culprit — the microwave, which genuinely shares its
2.4 GHz band — pins the crime to the exact worst moment (movie
night, right at the good part), and ends on the grudge it has
carried in silence: six years of taking the blame. Three short
sentences, deadpan, punch last.

## How it runs

`main.ts` (Node 22+, standard library only) validates the line
(single line, at most 280 characters, no surrounding whitespace,
ends with a period), writes it to `/output/entry.txt`, then reads
it back and checks it matches byte for byte. Deterministic: no
input, no network, no randomness, no clock.
