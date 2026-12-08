import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const rawPortrait = path.join(root, 'raw-assets', 'profile-original.png');
const fallbackPortrait = path.join(root, 'public', 'profile.png');
const portraitSource = fs.existsSync(rawPortrait) ? rawPortrait : fallbackPortrait;

const imagesDir = path.join(root, 'public', 'images');
fs.mkdirSync(imagesDir, { recursive: true });

async function generatePortraitVariants() {
  if (!fs.existsSync(portraitSource)) {
    console.warn('No portrait source found; skipping portrait optimization.');
    return;
  }

  const widths = [480, 800, 1200];
  for (const w of widths) {
    await sharp(portraitSource)
      .resize({ width: w })
      .webp({ quality: 80 })
      .toFile(path.join(imagesDir, `profile-${w}.webp`));
  }

  await sharp(portraitSource)
    .resize({ width: 800 })
    .avif({ quality: 55 })
    .toFile(path.join(imagesDir, 'profile-800.avif'));

  if (fs.existsSync(fallbackPortrait)) {
    fs.unlinkSync(fallbackPortrait);
  }
  console.log('Generated optimized portrait variants in public/images/');
}

async function generateOgImage() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#090B10" />
      <rect x="40" y="40" width="1120" height="550" rx="24" fill="#10141D" stroke="#242D3A" stroke-width="2" />
      <circle cx="110" cy="120" r="10" fill="#EF505B" />
      <circle cx="150" cy="120" r="10" fill="#3B82F6" />
      <text x="190" y="130" font-family="monospace" font-size="24" font-weight="700" fill="#A0A9B7" letter-spacing="4">SD // PORTFOLIO</text>
      <text x="100" y="310" font-family="sans-serif" font-size="72" font-weight="700" fill="#F3F5F8">Sameera D. Upadhya</text>
      <text x="100" y="385" font-family="sans-serif" font-size="32" fill="#A0A9B7">Full-Stack &amp; Applied AI Developer • CSE Undergraduate</text>
      <text x="100" y="510" font-family="monospace" font-size="22" fill="#3B82F6">Building ideas into intelligent, real-world experiences.</text>
    </svg>
  `;
  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'public', 'og-image.png'));
  console.log('Generated public/og-image.png');
}

async function generateFavicons() {
  const svgPath = path.join(root, 'public', 'favicon.svg');
  const svgBuffer = fs.readFileSync(svgPath);

  const sizes = [
    { name: 'favicon-96x96.png', size: 96 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'icon-192.png', size: 192 },
    { name: 'icon-512.png', size: 512 },
  ];

  for (const { name, size } of sizes) {
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(path.join(root, 'public', name));
  }

  // Maskable 512x512 with 20% safe-zone padding
  const inner = await sharp(svgBuffer).resize(340, 340).png().toBuffer();
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 9, g: 11, b: 16, alpha: 1 },
    },
  })
    .composite([{ input: inner, gravity: 'center' }])
    .png()
    .toFile(path.join(root, 'public', 'icon-maskable-512.png'));

  // Simple 32x32 PNG wrapped as favicon.ico
  const ico32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(ico32.length, 8);
  entry.writeUInt32LE(22, 12);

  fs.writeFileSync(path.join(root, 'public', 'favicon.ico'), Buffer.concat([header, entry, ico32]));
  console.log('Generated favicon set in public/');
}

await generatePortraitVariants();
await generateOgImage();
await generateFavicons();
