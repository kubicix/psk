import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimize() {
  const heroPath = 'public/images/asyaozcanpp.webp';
  const original = fs.readFileSync(heroPath);
  console.log('Original hero image size:', original.length);

  // Resize to 720x720 and encode with optimal WebP compression
  const optimized = await sharp(original)
    .resize(720, 720, { fit: 'cover' })
    .webp({ quality: 80, effort: 6 })
    .toBuffer();

  fs.writeFileSync(heroPath, optimized);
  console.log('Optimized hero image size:', optimized.length);
}

optimize().catch(console.error);
