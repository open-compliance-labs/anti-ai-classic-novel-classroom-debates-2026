#!/usr/bin/env node
/**
 * Offline FERPA/COPPA-Safe Classroom Reaping & Socratic Seminar Table Shuffler
 * Zero dependencies, zero network calls — student first names never leave your laptop.
 *
 * Usage:
 *   node bin/reaping-roster.mjs --novel hunger-games --names "Maya R.,Liam K.,Chloe T.,Noah M.,Ava S.,Lucas B."
 *   node bin/reaping-roster.mjs --novel 1984 --file sample-roster.txt
 */
import fs from 'node:fs';

const TABLES = {
  'hunger-games': ['District 1 (Luxury)', 'District 2 (Masonry)', 'District 3 (Tech)', 'District 4 (Fishing)', 'District 7 (Lumber)', 'District 11 (Agriculture)', 'District 12 (Coal)', 'The Capitol'],
  'the-giver': ['Nurturers', 'Elders Council', 'Receiver of Memory', 'Department of Justice', 'Instructors', 'Engineers'],
  '1984': ['Ministry of Truth', 'Ministry of Peace', 'Ministry of Plenty', 'Outer Party Archivists', 'Proles Historians', 'Newspeak Linguists'],
  'fahrenheit-451': ['Firehouse 451', 'Clarisse Observers', 'Faber Mentors', 'Parlor Wall Citizens', 'Book People Archivists'],
  'lord-of-the-flies': ['Conch Assembly (Ralph)', 'Signal Fire Keepers', 'Choir Hunters (Jack)', 'Simon Observers', 'Castle Rock Scouts'],
  'animal-farm': ['Windmill Planners', 'Commandment Archivists', 'Working Horses (Boxer)', 'Skeptics (Benjamin)', 'Farmhouse Delegates']
};

function parseArgs(argv) {
  const out = { novel: 'hunger-games', names: '', file: '', seed: 2026 };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--novel' && argv[i + 1]) out.novel = argv[++i].toLowerCase();
    else if (k === '--names' && argv[i + 1]) out.names = argv[++i];
    else if (k === '--file' && argv[i + 1]) out.file = argv[++i];
    else if (k === '--seed' && argv[i + 1]) out.seed = Number(argv[++i]) || 2026;
  }
  return out;
}

function seededShuffle(arr, seed) {
  const copy = arr.slice();
  let s = (seed >>> 0) || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const args = parseArgs(process.argv.slice(2));
const groups = TABLES[args.novel] || TABLES['hunger-games'];
let rawNames = [];
if (args.file && fs.existsSync(args.file)) {
  rawNames = fs.readFileSync(args.file, 'utf8').split(/[\r\n,]+/).map((s) => s.trim()).filter(Boolean);
} else if (args.names) {
  rawNames = args.names.split(/[\r\n,]+/).map((s) => s.trim()).filter(Boolean);
} else {
  rawNames = ['Maya R.', 'Liam K.', 'Chloe T.', 'Noah M.', 'Ava S.', 'Lucas B.', 'Sofia P.', 'Ethan W.', 'Zoe H.', 'Mason D.', 'Ella G.', 'Logan C.'];
}

const shuffled = seededShuffle(rawNames, args.seed);
const buckets = groups.map((name) => ({ group: name, students: [] }));
shuffled.forEach((student, idx) => {
  buckets[idx % buckets.length].students.push(student);
});

console.log(`=== Anti-AI Socratic Seminar Tables (${args.novel}) · N=${shuffled.length} ===`);
buckets.filter((b) => b.students.length > 0).forEach((b) => {
  console.log(`- ${b.group}: ${b.students.join(', ')}`);
});
console.log('\nNeed live whiteboard fullscreen projection, 10-minute debate timers & 35 printable Reaping slips?');
console.log('-> https://districtquiz.com/anti-ai-classroom-kit/');
