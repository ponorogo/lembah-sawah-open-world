# Lembah Sawah — Kurir Gabah & Motor Bebek

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/ponorogo/lembah-sawah-open-world/rank.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/ponorogo/lembah-sawah-open-world/reward.svg)](https://make.fun/c/best-open-world-game-20261224-0000)

One harvest day in an Indonesian terraced-rice valley. You are the hamlet's
**gabah courier**: eight errands chain the whole map together — mill the rice
at Pak Darma's penggilingan, deliver beras to **Pasar Wage**, carry coffee to
Mbah Wiryo's warung, open the gates at **Bendungan Tirta**, haul seed to the
north terraces, bring the tumpeng to the mosque, the invitation to the
balai desa, and the harvest banner home before magrib.

Walk the bunds between mirror paddies — or gas your red **motor bebek** down
the dirt roads. Mind the petrol: it is sold *eceran*, by the glass bottle, at
warungs, the market, and hamlets. Run dry and you walk.

## The world

- **One continuous valley** (3400×2400), no loading screens: terraced and
  flooded sawah, a river with two road bridges and a swaying **jembatan
  gantung**, three dirt roads, banana/palm/bamboo groves, a dam reservoir,
  and a volcano on the northern horizon.
- **10 landmarks** — Dusun Krajan, Penggilingan Padi, Pasar Wage, Bendungan
  Tirta, Masjid Al-Ikhlas, Balai Desa, Jembatan Gantung, Warung Kopi Mbah
  Wiryo, Pohon Beringin Raksasa, Sawah Terasering Lor.
- **30 named villagers** wander their hamlets; ducks and chickens do as they
  please. A day clock tints the valley from dawn gold to dusk.
- **8 chained delivery quests** with cargo on your back (or in the motor's
  crate), pay in ribu, a dotted route line, and a bouncing objective pin.
- **Minimap + full valley map** (M) showing river, roads, landmarks, your
  parked motor, and the quest route.
- Synthesized WebAudio: gamelan-ish plucks, delivery chimes, a two-tone horn.
  Zero network requests, zero assets — one static HTML file.

## How to play

Open `game/index.html` in a desktop browser. Press any key to start.

| Input | Action |
| --- | --- |
| `W A S D` / arrows | Walk / throttle and steer |
| `Shift` | Sprint on foot |
| `E` | Mount / dismount the motor bebek |
| `F` | Buy eceran petrol (warung / market / hamlet, 10 ribu) |
| Mouse click | Set a waypoint and head there |
| `M` | Full valley map |
| `Space` | Horn (while riding) |
| `N` | Mute |

Follow the yellow dotted route to the red pin. Pick up the cargo, deliver it,
get paid, take the next errand. Finish all eight for **Panen Raya**.

## Hand-in

`node main.ts` (Node 22+) copies `game/` and `screenshots/` into
`MAKEFUN_OUTPUT_DIR` and writes a deterministic `dossier.json` (title, pitch,
world contents, controls, SHA-256 file manifest).

## License

MIT — see [LICENSE](LICENSE).
