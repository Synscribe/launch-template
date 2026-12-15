import { createRequire } from "module";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function findProjectRoot(startDir) {
  let dir = startDir;
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, "package.json"))) return dir;
    dir = path.dirname(dir);
  }
  throw new Error("Could not find project root (no package.json found)");
}

const projectRoot = findProjectRoot(__dirname);
const require = createRequire(path.join(projectRoot, "package.json"));
const satori = require("satori").default;

const FONT_CACHE_DIR = path.join(__dirname, ".font-cache");
const FONT_FAMILY = "Plus Jakarta Sans";
const WEIGHTS = [400, 500, 600, 700, 800];

function fontUrl(weight) {
  return `https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans@latest/latin-${weight}-normal.ttf`;
}

async function loadFonts() {
  fs.mkdirSync(FONT_CACHE_DIR, { recursive: true });

  return Promise.all(
    WEIGHTS.map(async (weight) => {
      const cached = path.join(FONT_CACHE_DIR, `PlusJakartaSans-${weight}.ttf`);
      if (!fs.existsSync(cached)) {
        const res = await fetch(fontUrl(weight));
        if (!res.ok)
          throw new Error(
            `Failed to download font weight ${weight}: ${res.status}`,
          );
        fs.writeFileSync(cached, Buffer.from(await res.arrayBuffer()));
      }
      return { name: FONT_FAMILY, weight, data: fs.readFileSync(cached) };
    }),
  );
}

async function main() {
  const [inputPath, outputPath] = process.argv.slice(2);

  if (!inputPath || !outputPath) {
    console.error("Usage: node render.mjs <input.mjs> <output.svg>");
    process.exit(1);
  }

  const absInput = path.resolve(inputPath);
  const absOutput = path.resolve(outputPath);

  let mod;
  try {
    mod = await import(absInput);
  } catch (err) {
    console.error(`Failed to import module: ${err.message}`);
    process.exit(1);
  }

  const config = mod.default;
  if (!config || !config.element) {
    console.error("Module must default-export { element, width?, height? }");
    process.exit(1);
  }

  const width = config.width ?? 420;
  const height = config.height ?? 600;

  let fonts;
  try {
    fonts = await loadFonts();
  } catch (err) {
    console.error(`Font loading failed: ${err.message}`);
    process.exit(1);
  }

  const svg = await satori(config.element, { width, height, fonts });

  fs.mkdirSync(path.dirname(absOutput), { recursive: true });
  fs.writeFileSync(absOutput, svg);
  console.log(`Saved ${absOutput} (${width}x${height})`);
}

main();
