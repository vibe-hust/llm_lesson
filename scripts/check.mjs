import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { lessons, resources, tracks, projects, preparations, milestones } from '../dist/content.js';
import { lectureSlot, weekRange, weekTopics, dateNote } from '../dist/schedule.js';
import { attentionWeights, attentionExamples } from '../dist/attention.js';
import { ENABLE_PYTHON_EXERCISES } from '../dist/config.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
assert.equal(lessons.length, 16);
assert.deepEqual(lessons.map(l => l.id), Array.from({length: 16}, (_, i) => i + 1));
assert.equal(new Set(lessons.map(lesson => lesson.id)).size, 16);
assert.equal(lessons.reduce((sum, lesson) => sum + lesson.hours, 0), 32);
for (const [id, track] of Object.entries(tracks)) {
  assert.equal(lessons.filter(lesson => lesson.track === id).reduce((sum, lesson) => sum + lesson.hours, 0), track.hours, `${id} hour allocation`);
}
for (const lesson of lessons) {
  assert.ok(lesson.buildsOn.every(id => id >= 1 && id < lesson.id), `Check prerequisites for ${lesson.id}`);
  if (lesson.guideSection) {
    const guide = await readFile(path.join(root, 'dist/lessons', lesson.guide + '.html'), 'utf8');
    assert.ok(guide.includes(`id="${lesson.guideSection}"`));
  }
  assert.ok(tracks[lesson.track] && lesson.objectives.length && lesson.practice && lesson.evidence && lesson.projectUse);
  if (lesson.preparation) {
    assert.ok(preparations.find(item => item.id === lesson.preparation)?.lessons.includes(lesson.id), `Missing preparation mapping for lesson ${lesson.id}`);
  }
  if (lesson.guide) await access(path.join(root, 'dist/lessons', `${lesson.guide}.html`));
  for (const id of lesson.reads) assert.ok(resources.some(resource => resource.id === id), `Missing resource ${id}`);
}
assert.deepEqual(preparations.map(item => item.id), ['A', 'B', 'C']);
assert.deepEqual(preparations.map(item => item.weight), [30, 35, 35]);
assert.equal(preparations.reduce((total, item) => total + item.weight, 0), 100);
assert.deepEqual(preparations.flatMap(item => item.lessons), lessons.map(lesson => lesson.id));
for (const preparation of preparations) {
  for (const id of preparation.lessons) assert.equal(lessons.find(lesson => lesson.id === id)?.preparation, preparation.id);
}
assert.equal(projects.length, 3);
for (const example of Object.values(attentionExamples)) {
  for (const causal of [false, true]) {
    for (const temperature of [0.3, 1, 2]) {
      for (let index = 0; index < example.queries.length; index++) {
        const weights = attentionWeights(example.queries[index], example.keys, { causal, queryIndex: index, temperature });
        assert.ok(Math.abs(weights.reduce((sum, value) => sum + value, 0) - 1) < 1e-12, 'Attention rows must normalize');
        assert.ok(weights.every(value => Number.isFinite(value) && value >= 0));
        if (causal) assert.ok(weights.slice(index + 1).every(value => value === 0), 'Masked positions must contribute zero');
      }
    }
  }
}
assert.deepEqual(attentionWeights([1, 0], [[1, 0], [1, 0]]), [0.5, 0.5]);
assert.throws(() => attentionWeights([1], [[1]], { temperature: 0 }));
assert.equal(typeof ENABLE_PYTHON_EXERCISES, 'boolean');
const dist = path.join(root, 'dist');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => entry.isDirectory()
    ? walk(path.join(directory, entry.name)) : [path.join(directory, entry.name)]));
  return nested.flat();
}
const files = await walk(dist);
const pages = new Map();
for (const file of files.filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate HTML IDs in ${file}`);
  pages.set(file, { html, ids });
}
for (const [file, { html }] of pages) {
  for (const match of html.matchAll(/(?:href|src|data-source)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(https?:|mailto:)/.test(target)) continue;
    const [relative, anchor] = target.split('#');
    const pathname = relative.split('?')[0];
    const destination = pathname ? path.resolve(path.dirname(file), pathname) : file;
    await access(destination);
    if (anchor) assert.ok(pages.get(destination)?.ids.includes(anchor), `Missing anchor ${target} in ${file}`);
  }
}
for (const file of files.filter(file => file.endsWith('.js'))) {
  execFileSync(process.execPath, ['--check', file]);
}
const syllabus = await readFile(path.join(root, 'dist/syllabus.md'), 'utf8');
const homepage = pages.get(path.join(dist, 'index.html')).html;
assert.deepEqual([...homepage.matchAll(/data-filter="([^"]+)"/g)].map(m => m[1]), ['all', ...Object.keys(tracks)]);
const timetable = homepage.match(/id="schedule"[\s\S]*?<\/table>/)?.[0];
assert.ok(timetable, 'Missing the lecture timetable');
const sessions = [...timetable.matchAll(/<tr>(.*?)<\/tr>/gs)].map(row => row[1].replace(/<[^>]+>/g, ''));
assert.deepEqual(sessions, ['Tuesday14:00–15:35Periods 5–6', 'Friday10:10–11:50Periods 3–4']);
assert.equal(lessons.length, sessions.length * 8);
assert.equal(weekTopics.length, 8);
assert.ok(syllabus.includes(dateNote));
for (const lesson of lessons) {
  const { week, day, date, iso, time, periods } = lectureSlot(lesson.id);
  const expected = new Date(Date.UTC(2027, 1, 23 + Math.floor((lesson.id - 1) / 2) * 7 + (lesson.id % 2 ? 0 : 3)));
  assert.equal(iso, expected.toISOString().slice(0, 10));
  assert.equal(week, Math.ceil(lesson.id / 2));
  assert.equal(day + time + 'Periods ' + periods, sessions[(lesson.id - 1) % 2]);
  assert.ok(syllabus.includes(`Week ${week} · ${day}, ${date}, 2027 · ${time} · Periods ${periods}`));
}
assert.deepEqual(milestones.map(([week]) => week), [9, 10, 11, 12, 13, 14, 15, 16]);
assert.equal(weekRange(9), 'Apr 19–25');
assert.equal(weekRange(15), 'May 31–Jun 6');
assert.equal(weekRange(16), 'Jun 7–13');
for (const [week, title] of milestones) assert.ok(syllabus.includes(`Week ${week} · ${weekRange(week)} · ${title}`));
for (const label of ['14:00–15:35', '10:10–11:50', 'Room 212, East Building 12']) {
  assert.ok(syllabus.includes(label), `Syllabus missing ${label}`);
}
for (const lesson of lessons) assert.ok(syllabus.includes(lesson.title), `Syllabus missing lesson ${lesson.id}`);
execFileSync('python3', [path.join(root, 'scripts/check_exercises.py')], { stdio: 'inherit' });
console.log(`Passed: 16 lessons, 32 hours, resource mappings, attention checks, ${pages.size} HTML pages and local links, JavaScript syntax, Python exercises, and syllabus completeness.`);
