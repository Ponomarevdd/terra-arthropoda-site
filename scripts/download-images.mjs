import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'image-manifest.json');
const PHOTOS_DIR = path.join(ROOT, 'public', 'images', 'photos');
const GEAR_DIR = path.join(ROOT, 'public', 'images', 'gear');
const FORCE = process.argv.includes('--force');
const CONCURRENCY = 6;
const MAX_ATTEMPTS = 4;
const TIMEOUT_MS = 35_000;

async function exists(filePath) {
  try {
    const st = await fs.stat(filePath);
    return st.size > 0;
  } catch {
    return false;
  }
}

async function fetchBuffer(url) {
  let lastErr;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }
      const arr = await res.arrayBuffer();
      const buf = Buffer.from(arr);
      if (buf.length < 512) {
        throw new Error(`Response too small (${buf.length} bytes)`);
      }
      return buf;
    } catch (err) {
      lastErr = err;
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
      }
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(`Failed after ${MAX_ATTEMPTS} attempts: ${lastErr?.message || lastErr}`);
}

async function processPhoto(item) {
  const fullPath = path.join(PHOTOS_DIR, `${item.slug}.webp`);
  const smPath = path.join(PHOTOS_DIR, `${item.slug}-sm.webp`);

  if (!FORCE && (await exists(fullPath)) && (await exists(smPath))) {
    return { slug: item.slug, status: 'cached' };
  }

  const buf = await fetchBuffer(item.url);

  const [fullInfo, smInfo] = await Promise.all([
    sharp(buf)
      .rotate()
      .resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(fullPath),
    sharp(buf)
      .rotate()
      .resize({ width: 840, height: 840, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(smPath),
  ]);

  return {
    slug: item.slug,
    status: 'downloaded',
    fullKb: Math.round(fullInfo.size / 1024),
    smKb: Math.round(smInfo.size / 1024),
  };
}

async function processGear(item) {
  const outPath = path.join(GEAR_DIR, `${item.slug}.webp`);

  if (!FORCE && (await exists(outPath))) {
    return { slug: item.slug, status: 'cached' };
  }

  const buf = await fetchBuffer(item.url);

  const info = await sharp(buf)
    .rotate()
    .resize({ width: 840, height: 840, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 95, effort: 5 })
    .toFile(outPath);

  return {
    slug: item.slug,
    status: 'downloaded',
    fullKb: Math.round(info.size / 1024),
  };
}

async function runPool(items, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  await fs.mkdir(PHOTOS_DIR, { recursive: true });
  await fs.mkdir(GEAR_DIR, { recursive: true });

  const tasks = [
    ...manifest.photos.map((item) => ({ type: 'photo', item })),
    ...manifest.gear.map((item) => ({ type: 'gear', item })),
  ];

  let done = 0;
  let downloaded = 0;
  let cached = 0;
  const failures = [];

  await runPool(tasks, async (task) => {
    try {
      const res =
        task.type === 'photo'
          ? await processPhoto(task.item)
          : await processGear(task.item);
      done++;
      if (res.status === 'cached') {
        cached++;
      } else {
        downloaded++;
        const sizes = res.smKb != null ? `${res.fullKb} KB / ${res.smKb} KB` : `${res.fullKb} KB`;
        console.log(`[${done}/${tasks.length}] ${task.type}:${res.slug} -> ${sizes}`);
      }
    } catch (err) {
      done++;
      console.error(`[${done}/${tasks.length}] FAILED ${task.type}:${task.item.slug}: ${err.message}`);
      failures.push({ slug: task.item.slug, url: task.item.url, error: err.message });
    }
  });

  console.log(`\nDone: ${downloaded} downloaded, ${cached} cached, ${failures.length} failed.`);
  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
