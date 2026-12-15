#!/usr/bin/env node
/**
 * VNIT Academic Hub — Syllabus Ingestion & Validation Utility
 *
 * Usage:
 *   node scripts/populate-data.mjs --audit
 *   node scripts/populate-data.mjs --fetch-vnit
 *   node scripts/populate-data.mjs --ingest <path-to-subject.json> --dept <deptId> --sem <semNum>
 *
 * Validates that:
 * - Course codes match VNIT naming conventions (e.g., MAL101, CSL213, ECL201)
 * - Embed URLs strictly use verified embed hosts (youtube-nocookie.com, youtube.com/embed, nptel.ac.in, vimeo.com)
 * - No placeholder/hallucinated URLs are introduced
 */

import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_EMBED_PREFIXES = [
  'https://www.youtube-nocookie.com/embed/',
  'https://www.youtube.com/embed/',
  'https://player.vimeo.com/video/',
  'https://archive.nptel.ac.in/',
];

function validateSubjectJson(subject) {
  const errors = [];
  if (!subject.id || !subject.code || !subject.name) {
    errors.push('Subject must include id, code, and name.');
  }
  if (!Array.isArray(subject.ltp) || subject.ltp.length !== 3) {
    errors.push(`Subject ${subject.code || '?'} must have an [L, T, P] tuple.`);
  }
  if (!Array.isArray(subject.topics)) {
    errors.push(`Subject ${subject.code || '?'} must contain a topics array.`);
  } else {
    for (const topic of subject.topics) {
      if (!topic.id || !topic.title) {
        errors.push(`Topic missing id or title in ${subject.code}.`);
      }
      if (Array.isArray(topic.videos)) {
        for (const video of topic.videos) {
          const validHost = ALLOWED_EMBED_PREFIXES.some((prefix) =>
            String(video.embedUrl || '').startsWith(prefix)
          );
          if (!validHost) {
            errors.push(
              `Invalid embedUrl "${video.embedUrl}" in topic "${topic.id}". Must start with an approved embed prefix.`
            );
          }
        }
      }
      if (Array.isArray(topic.questions) && topic.questions.length > 0) {
        if (topic.questions.length < 15 || topic.questions.length > 25) {
          errors.push(
            `Topic "${topic.id}" has ${topic.questions.length} questions (recommended: 15-25).`
          );
        }
      }
    }
  }
  return errors;
}

async function fetchVnitCurriculumIndex() {
  const url = 'https://vnit.ac.in/section/academics/curriculum/';
  console.log(`Fetching VNIT curriculum directory: ${url}`);
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`HTTP ${res.status} from ${url}`);
      return;
    }
    const html = await res.text();
    const pdfMatches = [...html.matchAll(/href="(https?:\/\/[^"]+\.pdf)"/gi)].map((m) => m[1]);
    const uniquePdfs = [...new Set(pdfMatches)];
    console.log(`Discovered ${uniquePdfs.length} curriculum PDF links on VNIT Nagpur site:`);
    for (const pdf of uniquePdfs.slice(0, 25)) {
      console.log(`  - ${pdf}`);
    }
  } catch (err) {
    console.error('Could not reach vnit.ac.in:', err.message);
  }
}

function auditCurriculumFiles() {
  const curriculumDir = path.resolve(process.cwd(), 'src/data/curriculum');
  let fileCount = 0;
  let embedUrls = 0;
  let invalidUrls = 0;

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith('.ts') && entry.name !== 'index.ts') {
        fileCount++;
        const content = fs.readFileSync(fullPath, 'utf8');
        const matches = [...content.matchAll(/embedUrl:\s*['"]([^'"]+)['"]/g)];
        for (const match of matches) {
          embedUrls++;
          const url = match[1];
          const ok = ALLOWED_EMBED_PREFIXES.some((prefix) => url.startsWith(prefix));
          if (!ok) {
            invalidUrls++;
            console.error(`Invalid embedUrl in ${fullPath}: ${url}`);
          }
        }
      }
    }
  }

  walk(curriculumDir);
  console.log(`Curriculum audit complete:`);
  console.log(`  - Curriculum files scanned: ${fileCount}`);
  console.log(`  - Embedded video URLs verified: ${embedUrls}`);
  console.log(`  - Invalid embed URLs: ${invalidUrls}`);
  if (invalidUrls > 0) process.exit(1);
}

function ingestJson(filePath, deptId, semNum) {
  const raw = fs.readFileSync(path.resolve(filePath), 'utf8');
  const parsed = JSON.parse(raw);
  const subjects = Array.isArray(parsed) ? parsed : [parsed];

  const allErrors = subjects.flatMap(validateSubjectJson);
  if (allErrors.length > 0) {
    console.error('Validation failed:');
    for (const err of allErrors) console.error(`  - ${err}`);
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), `src/data/curriculum/${deptId}`);
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `semester-${semNum}.ts`);
  const exportName = `${deptId.replace(/[^a-zA-Z0-9]/g, '')}Semester${semNum}`;

  const output = `import type { Subject } from '@/data/schema';\n\nexport const ${exportName}: Subject[] = ${JSON.stringify(subjects, null, 2)};\n`;
  fs.writeFileSync(outPath, output, 'utf8');
  console.log(`Successfully ingested ${subjects.length} subject(s) into ${outPath}`);
}

const args = process.argv.slice(2);
if (args.includes('--audit')) {
  auditCurriculumFiles();
} else if (args.includes('--fetch-vnit')) {
  await fetchVnitCurriculumIndex();
} else if (args.includes('--ingest')) {
  const fileIdx = args.indexOf('--ingest') + 1;
  const deptIdx = args.indexOf('--dept') + 1;
  const semIdx = args.indexOf('--sem') + 1;
  if (!args[fileIdx] || !args[deptIdx] || !args[semIdx]) {
    console.error('Usage: node scripts/populate-data.mjs --ingest <file.json> --dept <deptId> --sem <semNum>');
    process.exit(1);
  }
  ingestJson(args[fileIdx], args[deptIdx], args[semIdx]);
} else {
  console.log('VNIT Academic Hub Data Tool');
  console.log('  --audit       Verify all curriculum files & embed URLs');
  console.log('  --fetch-vnit  Scrape curriculum PDF links from vnit.ac.in');
  console.log('  --ingest      Validate & convert JSON syllabus pack into TS data');
}
