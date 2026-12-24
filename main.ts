// Lembah Sawah — make.fun hand-in (Node 22, no dependencies).
//
// Copies the finished game and its screenshots from beside this file into
// MAKEFUN_OUTPUT_DIR, then writes dossier.json describing the entry:
// title, pitch, controls, world contents, and a sorted file manifest with
// SHA-256 hashes and byte sizes. Output is deterministic: sorted paths,
// no timestamps, so two runs produce identical bytes.

import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const TITLE =
  "LEMBAH SAWAH: Kurir Gabah & Motor Bebek — 10 landmarks, 8 harvest errands, " +
  "terraced paddies, one river, three bridges; cross the valley on foot or by motor bebek";

const DOSSIER = {
  title: TITLE,
  slug: "best-open-world-game-20261224-0000",
  pitch:
    "One harvest day in an Indonesian terraced-rice valley. You are the hamlet's " +
    "gabah courier: eight errands chain the whole map together — mill the rice, " +
    "deliver it to Pasar Wage, carry coffee to the warung, open the dam gates, " +
    "haul seed to the north terraces, bring the tumpeng to the mosque, the " +
    "invitation to the village hall, and the harvest banner home before magrib. " +
    "Walk the bunds between mirror paddies or gas your red motor bebek down " +
    "dirt roads — mind the eceran petrol, sold by the bottle at warungs.",
  world: {
    size: "3400x2400 world units, one continuous valley, no loading screens",
    landmarks: [
      "Dusun Krajan", "Penggilingan Padi", "Pasar Wage", "Bendungan Tirta",
      "Masjid Al-Ikhlas", "Balai Desa", "Jembatan Gantung",
      "Warung Kopi Mbah Wiryo", "Pohon Beringin Raksasa", "Sawah Terasering Lor",
    ],
    geography:
      "A river with two road bridges and a swaying hanging bridge, three dirt " +
      "roads, terraced and flooded paddies, banana/palm/bamboo groves, a dam " +
      "reservoir, and a volcano on the northern horizon.",
    inhabitants: "30 named villagers who wander their hamlets, plus ducks and chickens.",
    tasks: "8 chained delivery errands with cargo, pay, and a dotted route line to the objective pin.",
    travel: "On foot (walk/sprint, bunds and hanging bridge) or by motor bebek (fast on roads, rough off-road, burns petrol).",
  },
  controls: {
    "WASD / arrows": "walk / throttle and steer",
    Shift: "sprint on foot",
    E: "mount / dismount the motor bebek",
    F: "buy eceran petrol at a warung, market, or hamlet",
    "Mouse click": "set a waypoint and walk/ride to it",
    M: "full valley map with route and landmark names",
    Space: "horn (while riding)",
    N: "mute",
  },
  tech:
    "Single static game/index.html, canvas 2D, synthesized WebAudio (gamelan-ish " +
    "plucks and a two-tone horn), zero network requests, no assets to load. " +
    "Day clock tints the valley from dawn to dusk; minimap and full map show " +
    "river, roads, landmarks, motor, player, and the quest route.",
  screenshots: [
    "screenshots/1-dusun-krajan.png — home hamlet at dawn, quest pin, minimap, HUD",
    "screenshots/2-jembatan-sungai.png — riding the motor bebek over the river bridge",
    "screenshots/3-pasar-wage.png — market stalls, delivery in hand",
    "screenshots/4-peta-lembah.png — full valley map: route, landmarks, river, roads",
  ],
};

function copyTree(from: string, to: string): void {
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, {
    recursive: true,
    filter: (src) => !src.split(/[\\/]/).some((part) => part.startsWith(".") && part.length > 1),
  });
}

function manifest(root: string): { path: string; bytes: number; sha256: string }[] {
  const out: { path: string; bytes: number; sha256: string }[] = [];
  const walk = (dir: string): void => {
    for (const name of readdirSync(dir).sort()) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else {
        const data = readFileSync(p);
        out.push({
          path: relative(root, p).split(/[\\/]/).join("/"),
          bytes: data.length,
          sha256: createHash("sha256").update(data).digest("hex"),
        });
      }
    }
  };
  walk(root);
  return out.sort((a, b) => (a.path < b.path ? -1 : 1));
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  copyTree(join(here, "game"), join(out, "game"));
  copyTree(join(here, "screenshots"), join(out, "screenshots"));
  const files = [...manifest(join(out, "game")).map((f) => ({ ...f, path: `game/${f.path}` })),
                 ...manifest(join(out, "screenshots")).map((f) => ({ ...f, path: `screenshots/${f.path}` }))];
  const dossier = JSON.stringify({ ...DOSSIER, files }, null, 2) + "\n";
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`Lembah Sawah handed in: game/ (${files.filter((f) => f.path.startsWith("game/")).length} files), ` +
    `screenshots/ (${files.filter((f) => f.path.startsWith("screenshots/")).length} files) and dossier.json (${dossier.length} bytes) in ${out}`);
}

try {
  main();
} catch (error) {
  console.error(`Hand-in failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
