// Renders blog covers from the scenes in scenes.mjs.
//
//   node scripts/blog-cover/index.mjs <slug>                  writes public/images/blog/<slug>.webp
//   node scripts/blog-cover/index.mjs <slug> --preview a.png  PNG only, with the card crop marked
//   node scripts/blog-cover/index.mjs --sheet a.png           every scene on one sheet
//   node scripts/blog-cover/index.mjs --props a.png           every prop on one sheet
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { C, PROPS } from './props.mjs';
import { SCENES } from './scenes.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = 1200;
const H = 630; // OG size; the blog card crops this to its middle 1008 px (16:10)
const FLOOR = 470;

const WALLS = {
  lavender: { wall: C.lavender, disc: '#F3F2FE', floor: '#D6D1F4' },
  sky: { wall: '#DCEBFE', disc: '#F0F7FF', floor: '#C2DBF9' },
  peach: { wall: '#FBE8DD', disc: '#FFF6F0', floor: '#F3D2BF' },
  sage: { wall: '#E1EFE7', disc: '#F3FAF6', floor: '#C6DFD1' },
  night: { wall: '#3D2A78', disc: '#4C3690', floor: '#2F1F61' },
};

function place([name, x, y, scale = 1, options = {}]) {
  if (!PROPS[name]) throw new Error(`Unknown prop "${name}"`);
  const { flip, rotate = 0, ...rest } = options;
  return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})">${PROPS[name](rest)}</g>`;
}

export function sceneSvg({ wall = 'lavender', disc = [600, 330, 250], props }) {
  const tones = WALLS[wall];
  const [cx, cy, r] = disc;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${tones.wall}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${tones.disc}"/>
    <rect y="${FLOOR - 9}" width="${W}" height="9" fill="${tones.disc}" opacity=".8"/>
    <rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${tones.floor}"/>
    ${props.map(place).join('\n')}
  </svg>`;
}

const render = (svg) => sharp(Buffer.from(svg), { density: 144 }).resize(W, H);

async function sheet(tiles, file, columns, tileWidth, tileHeight) {
  await sharp({
    create: {
      width: columns * tileWidth,
      height: Math.ceil(tiles.length / columns) * tileHeight,
      channels: 3,
      background: '#ffffff',
    },
  })
    .composite(
      tiles.map((input, i) => ({
        input,
        left: (i % columns) * tileWidth,
        top: Math.floor(i / columns) * tileHeight,
      }))
    )
    .png()
    .toFile(file);
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

  if (flag('--props')) {
    const tiles = await Promise.all(
      Object.keys(PROPS).map((name) =>
        sharp(
          Buffer.from(
            `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="250" viewBox="-300 -430 600 500"><rect x="-300" y="-430" width="600" height="500" fill="${WALLS.lavender.wall}" stroke="#fff" stroke-width="6"/>${PROPS[name]()}</svg>`
          )
        )
          .png()
          .toBuffer()
      )
    );
    await sheet(tiles, flag('--props'), 6, 300, 250);
    console.log(Object.keys(PROPS).join(', '));
    return;
  }

  if (flag('--sheet')) {
    const tiles = await Promise.all(
      Object.values(SCENES).map((scene) =>
        render(sceneSvg(scene)).resize(480, 252).png().toBuffer()
      )
    );
    await sheet(tiles, flag('--sheet'), 4, 480, 252);
    console.log(Object.keys(SCENES).join(', '));
    return;
  }

  const slug = args[0];
  if (!SCENES[slug]) throw new Error(`No scene for "${slug}" in scripts/blog-cover/scenes.mjs`);
  const svg = sceneSvg(SCENES[slug]);

  if (flag('--preview')) {
    const guides = `<rect x="96" y="1" width="1008" height="628" fill="none" stroke="#E11D48" stroke-width="2" stroke-dasharray="10 8"/></svg>`;
    await render(svg.replace(/<\/svg>\s*$/, guides)).png().toFile(flag('--preview'));
    return;
  }

  const file = path.join(ROOT, 'public/images/blog', `${slug}.webp`);
  const info = await render(svg).webp({ quality: 88, effort: 6 }).toFile(file);
  console.log(`${path.relative(ROOT, file)} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
