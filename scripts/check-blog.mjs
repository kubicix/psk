// Publishing gate for blog posts. Exits 1 when a post must not go live.
//
//   node scripts/check-blog.mjs          every post
//   node scripts/check-blog.mjs <slug>   one post, with the stricter rules for new posts
//
// The wording rules come from docs/blog_documentation.md ("Mevzuata Uygun Dil").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BLOG = path.join(ROOT, 'src/content/blog');
const SITE = 'https://www.psikologasyaozcan.com.tr';
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

const BANNED = [
  /uzman psikolog/i,
  /klinik psikolog/i,
  /kliniğim/i,
  /tedavi ed(iyorum|iyoruz|eriz|erim)/i,
  /tanı koy(uyorum|uyoruz|arım|arız)/i,
  /özel eğitim programı/i,
  /(aile|çift) (danışmanlığı|terapisi)/i,
  /garanti/i,
  /en iyi psikolog/i,
  /başarı oranı/i,
  /(₺|\bTL\b|ücretsiz|indirim|seans ücreti)/i,
];

const services = read('src/lib/services.ts');
const serviceSlugs = [...services.matchAll(/^ {4}slug: '([^']+)'/gm)].map((m) => m[1]);
const linkedPosts = new Set(
  [...services.matchAll(/relatedPostSlugs: \[([^\]]*)\]/g)].flatMap((m) =>
    [...m[1].matchAll(/'([^']+)'/g)].map((s) => s[1])
  )
);
const llms = read('public/llms.txt');
const posts = new Map(
  fs
    .readdirSync(BLOG)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => [file.slice(0, -4), matter(fs.readFileSync(path.join(BLOG, file), 'utf8'))])
);
const livePaths = new Set([
  '/',
  '/hakkimda',
  '/hizmetler',
  '/blog',
  '/iletisim',
  ...serviceSlugs.map((slug) => `/hizmetler/${slug}`),
  ...[...posts].filter(([, post]) => post.data.draft !== true).map(([slug]) => `/blog/${slug}`),
]);

async function check(slug, strict) {
  const { data, content } = posts.get(slug);
  const errors = [];
  const warnings = [];
  const need = (ok, message) => ok || errors.push(message);
  const want = (ok, message) => ok || (strict ? errors : warnings).push(message);
  const today = new Date().toLocaleDateString('sv-SE');

  need(data.slug === slug, `slug "${data.slug}" does not match the file name`);
  need(/^\d{4}-\d{2}-\d{2}$/.test(data.date) && data.date <= today, `date "${data.date}" is not a past or current YYYY-MM-DD`);
  need(!data.updated || (data.updated >= data.date && data.updated <= today), `updated "${data.updated}" is out of range`);
  need(data.title && data.description && data.tags?.length >= 2, 'title, description and at least 2 tags are required');
  want(data.description?.length >= 130 && data.description.length <= 160, `description is ${data.description?.length} characters (130-160)`);
  want(
    data.tags?.some((tag) => [...posts].some(([other, post]) => other !== slug && post.data.tags?.includes(tag))),
    'no tag is shared with another post, so "İlgili Yazılar" cannot match it'
  );

  const image = path.join(ROOT, 'public', data.image ?? '');
  if (data.image?.endsWith('.webp') && fs.existsSync(image)) {
    const { width, height } = await sharp(image).metadata();
    want(width >= 1200 && height >= 630, `image is ${width}x${height}, at least 1200x630 expected`);
  } else (data.draft === true && !strict ? warnings : errors).push(`image "${data.image}" is missing or not webp`);

  need(!/^# /m.test(content), 'body contains an H1');
  const words = content.trim().split(/\s+/).length;
  want(words >= 800 && words <= 1700, `${words} words (800-1700)`);

  const text = `${data.title}\n${data.description}\n${content}`;
  for (const rule of BANNED) {
    const hit = text.match(rule);
    if (hit) errors.push(`banned wording: "${hit[0]}"`);
  }
  for (const hit of text.match(/(%\s?\d+|yüzde \w+)/gi) ?? []) warnings.push(`check that "${hit}" names its source`);
  if (/danışan(ım|larım)/i.test(content)) warnings.push('mentions "danışanlarım": must not tell an invented client story');

  const links = [...content.matchAll(/\]\((\/[^)#\s]*)/g)].map((m) => m[1]);
  for (const link of links) need(livePaths.has(link) || data.draft === true, `link to a page that is not live: ${link}`);
  want(links.filter((link) => link.startsWith('/hizmetler/')).length >= 2, 'fewer than 2 links to service pages');
  want(links.includes('/iletisim'), 'no link to /iletisim');

  if (data.draft === true) warnings.push('draft: true, not published');
  else {
    need(linkedPosts.has(slug), 'slug is in no relatedPostSlugs list in src/lib/services.ts');
    need(llms.includes(`${SITE}/blog/${slug})`), 'no line in public/llms.txt');
  }
  return { errors, warnings };
}

const only = process.argv[2];
if (only && !posts.has(only)) throw new Error(`No post "${only}"`);
let failed = false;
for (const slug of only ? [only] : posts.keys()) {
  const { errors, warnings } = await check(slug, Boolean(only));
  failed ||= errors.length > 0;
  console.log(`${errors.length ? 'FAIL' : 'ok  '} ${slug}`);
  errors.forEach((message) => console.log(`     x ${message}`));
  warnings.forEach((message) => console.log(`     ! ${message}`));
}
process.exit(failed ? 1 : 0);
