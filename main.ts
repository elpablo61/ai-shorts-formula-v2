import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HOOK 0-2s: frozen wallet $0→$41, 'It traded while I slept.' CAP: line caps, Archivo, top, green $/red loss. BEATS: 0-2 freeze, 2-9 02:00/03:30/05:00, 9-15 failed tx, 15-24 balance, 24-30 'Sell or hold?' TOOLS: Descript+Runway 9:16, captions 0.3s. SERIES: same frame+caps, new vote";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
