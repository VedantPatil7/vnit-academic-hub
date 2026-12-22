#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const FILES = [
  'src/data/curriculum/first-year/semester-1.ts',
  'src/data/curriculum/first-year/semester-2.ts',
  'src/data/curriculum/cse/semester-3.ts',
  'src/data/curriculum/cse/semester-4.ts',
  'src/data/curriculum/cse/semester-5.ts',
  'src/data/curriculum/cse/semester-6.ts',
];

function loadSubjects(relPath) {
  const src = fs.readFileSync(path.resolve(relPath), 'utf8');
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', js);
  fn(mod.exports, () => ({}), mod);
  return Object.values(mod.exports)[0];
}

export async function verifyYouTubeVideo(id) {
  try {
    const oembedUrl =
      'https://www.youtube.com/oembed?url=' +
      encodeURIComponent(`https://www.youtube.com/watch?v=${id}`) +
      '&format=json';
    const oembedRes = await fetch(oembedUrl);
    if (!oembedRes.ok) {
      return { id, ok: false, reason: `oembed_${oembedRes.status}` };
    }
    const oembed = await oembedRes.json();

    const watchRes = await fetch(`https://www.youtube.com/watch?v=${id}`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    const html = await watchRes.text();
    const playableMatch = html.match(/"playableInEmbed":(true|false)/);
    const statusMatch = html.match(/"playabilityStatus":\{"status":"([A-Z_]+)"/);
    const playableInEmbed = playableMatch ? playableMatch[1] === 'true' : true;
    const status = statusMatch ? statusMatch[1] : 'UNKNOWN';

    const ok = status === 'OK' && playableInEmbed;
    return {
      id,
      ok,
      status,
      playableInEmbed,
      reason: ok ? 'ok' : `${status}_embed_${playableInEmbed}`,
      actualTitle: oembed.title,
      actualAuthor: oembed.author_name,
    };
  } catch (err) {
    return { id, ok: false, reason: err.message };
  }
}

async function main() {
  const slots = [];
  for (const rel of FILES) {
    const subjects = loadSubjects(rel);
    for (const subj of subjects) {
      for (const topic of subj.topics) {
        for (let idx = 0; idx < topic.videos.length; idx++) {
          const v = topic.videos[idx];
          const m = String(v.embedUrl || '').match(/embed\/([a-zA-Z0-9_-]{11})/);
          slots.push({
            file: rel,
            subjectCode: subj.code,
            subjectName: subj.name,
            topicId: topic.id,
            topicTitle: topic.title,
            optionIdx: idx + 1,
            listedTitle: v.title,
            listedInstructor: v.instructor,
            id: m ? m[1] : null,
          });
        }
      }
    }
  }

  const uniqueIds = [...new Set(slots.map((s) => s.id).filter(Boolean))];
  console.log(`Auditing ${slots.length} video slots (${uniqueIds.length} unique IDs)...`);

  const results = {};
  const batchSize = 15;
  for (let i = 0; i < uniqueIds.length; i += batchSize) {
    const batch = uniqueIds.slice(i, i + batchSize);
    const res = await Promise.all(batch.map(verifyYouTubeVideo));
    for (const r of res) results[r.id] = r;
  }

  let okSlots = 0;
  let brokenSlots = 0;
  for (const s of slots) {
    const r = s.id ? results[s.id] : null;
    if (r?.ok) okSlots++;
    else brokenSlots++;
  }
  console.log(`Slot summary -> OK: ${okSlots}, BROKEN/UNEMBEDDABLE: ${brokenSlots}`);

  for (const rel of FILES) {
    const fileSlots = slots.filter((s) => s.file === rel);
    const bad = fileSlots.filter((s) => !results[s.id]?.ok);
    console.log(`  ${rel}: ${fileSlots.length} slots, ${bad.length} broken/unembeddable`);
  }

  fs.writeFileSync(
    path.resolve('scripts/video-audit-report.json'),
    JSON.stringify({ slots, results }, null, 2)
  );
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('verify-videos.mjs')) {
  main();
}
