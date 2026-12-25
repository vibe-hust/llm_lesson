import { lessons, tracks, resources, preparations, projectRequirements, milestones } from './content.js?v=spring-2027-9';
import { lectureSlot, weekRange, weekTopics, dateNote } from './schedule.js?v=spring-2027-2';
import { attentionWeights, attentionExamples } from './attention.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const resourceById = id => resources.find(resource => resource.id === id);
const padded = value => String(value).padStart(2, '0');

$('#date-note').textContent = dateNote;

function lessonRow(lesson, slot) {
  return `<tr data-track="${lesson.track}">
    <td class="lesson-date">
      <time datetime="${slot.iso}">${slot.day.slice(0, 3)}, ${slot.date}</time>
      <span>${slot.time}</span>
      <small>Periods ${slot.periods}</small>
    </td>
    <th scope="row" class="lesson-theory">
      <button class="lesson-title" data-lesson="${lesson.id}" aria-haspopup="dialog" aria-label="Lesson ${lesson.id}: ${lesson.title}">${padded(lesson.id)}. ${lesson.title}</button>
      <p>${lesson.description}</p>
    </th>
    <td class="lesson-practice"><p>${lesson.practice}</p><span class="lesson-lab">${lesson.lab}</span></td>
  </tr>`;
}

function renderLessons(filter = 'all') {
  const selected = lessons.filter(lesson => filter === 'all' || lesson.track === filter);
  $('#lesson-count').textContent = `${selected.length} ${selected.length === 1 ? 'lesson' : 'lessons'} · ${selected.reduce((sum, item) => sum + item.hours, 0)} teaching hours`;
  const grid = $('#lesson-grid');
  grid.querySelectorAll('tbody').forEach(body => body.remove());
  const weeks = new Map();
  for (const lesson of selected) {
    const slot = lectureSlot(lesson.id);
    if (!weeks.has(slot.week)) weeks.set(slot.week, []);
    weeks.get(slot.week).push(lessonRow(lesson, slot));
  }
  for (const [week, rows] of weeks) {
    const group = grid.createTBody();
    group.id = `week-${week}`;
    group.innerHTML = `
      <tr class="week-row"><th scope="rowgroup" colspan="3"><strong>Week ${week}</strong> ${weekTopics[week - 1]}</th></tr>
      ${rows.join('')}`;
  }
  $$('[data-lesson]').forEach(button => button.addEventListener('click', () => openLesson(Number(button.dataset.lesson))));
}
$$('[data-filter]').forEach(button => button.addEventListener('click', () => {
  $$('[data-filter]').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  renderLessons(button.dataset.filter);
}));

let currentLesson = 1;
let dialogTrigger;
const dialog = $('#lesson-dialog');
function showLesson(id) {
  currentLesson = id;
  const lesson = lessons.find(item => item.id === id);
  const studyGuide = lesson.guide;
  const section = lesson.guideSection ? '#' + lesson.guideSection : '';
  const prior = lesson.buildsOn.map(n => padded(n) + '. ' + lessons[n - 1].title);
  const { week, day, date, time } = lectureSlot(id);
  $('#dialog-eyebrow').textContent = `Lesson ${padded(id)} · Week ${week} · ${day}, ${date}, 2027 · ${time} · ${$('.lecture-room').textContent}`;
  $('#dialog-content').innerHTML = `<h2 id="dialog-title">${lesson.title}</h2><p>${lesson.description}</p>
    ${studyGuide ? `<div class="dialog-section"><a href="lessons/${studyGuide}.html${section}">Open the detailed study guide →</a></div>` : ''}
    ${prior.length ? `<div class="dialog-section"><h3>Builds on</h3><p>${prior.join(' · ')}</p></div>` : ''}
    <div class="dialog-section"><h3>The essential idea</h3><p>${lesson.concept}</p></div>
    <div class="dialog-section"><h3>After this lesson, you can</h3><ul>${lesson.objectives.map(item => `<li>${item}</li>`).join('')}</ul></div>
    <div class="dialog-section"><h3>Put it into practice</h3><p>${lesson.practice}</p><span class="dialog-lab">${lesson.lab}</span></div>
    <div class="dialog-section"><h3>Show that you understand</h3><p>${lesson.evidence}</p></div>
    <div class="dialog-section"><h3>Connection to course design</h3><p>${lesson.projectUse}</p></div>
    <div class="dialog-section"><h3>Read with a purpose</h3>${lesson.reads.map(id => { const resource = resourceById(id); return `<a href="${resource.url}" target="_blank" rel="noopener noreferrer">${resource.title} ↗</a>`; }).join('')}</div>`;
  $('#dialog-counter').textContent = `${padded(id)} / 16`;
  $('#previous-lesson').disabled = id === 1;
  $('#next-lesson').disabled = id === lessons.length;
  dialog.scrollTop = 0;
}
function openLesson(id) {
  dialogTrigger = document.activeElement;
  showLesson(id);
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  $('.dialog-close').focus();
}
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const box = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; dialogTrigger?.focus(); });
$('#previous-lesson').addEventListener('click', () => { if (currentLesson > 1) showLesson(currentLesson - 1); });
$('#next-lesson').addEventListener('click', () => { if (currentLesson < lessons.length) showLesson(currentLesson + 1); });
renderLessons();

$('#teaching-allocation').textContent = Object.values(tracks).map(track => `${track.label} ${track.hours}h`).join(' · ');
$('#graded-assignments').innerHTML = preparations.map(item => `<tr><th scope="row">${item.id}. ${item.title}</th><td>${item.weight}%</td></tr>`).join('');
$('#preparation-list').innerHTML = preparations.map(item => `<li><strong>${item.id}. ${item.title}</strong> <span class="section-note">Lessons ${padded(item.lessons[0])}–${padded(item.lessons.at(-1))}</span><p>${item.deliverable}</p><p class="section-note">Course-design connection: ${item.projectUse}</p></li>`).join('');
$('#course-design-requirements').innerHTML = projectRequirements.map(item => `<li>${item}</li>`).join('');
$('#course-design-schedule').innerHTML = milestones.map(([week, title, description]) => `<li>
  <div class="project-week"><strong>Week ${week}</strong> <span>${weekRange(week)}</span></div>
  <div><strong>${title}</strong><p>${description}</p></div>
</li>`).join('');

let attentionMode = 'text';
let queryIndex = 2;
function renderQueries() {
  $('#query-buttons').innerHTML = attentionExamples[attentionMode].labels.map((label, index) => `<button data-query="${index}" aria-pressed="${index === queryIndex}"><span>${label}</span><span aria-hidden="true">${index === queryIndex ? '→' : '·'}</span></button>`).join('');
  $$('[data-query]').forEach(button => button.addEventListener('click', () => { queryIndex = Number(button.dataset.query); updateAttention(); }));
}
function updateAttention() {
  const example = attentionExamples[attentionMode];
  const causal = $('#causal-toggle').checked;
  const temperature = Number($('#temperature').value);
  $('#temperature-value').textContent = temperature.toFixed(1);
  $$('[data-query]').forEach(button => {
    const selected = Number(button.dataset.query) === queryIndex;
    button.setAttribute('aria-pressed', String(selected));
    button.lastElementChild.textContent = selected ? '→' : '·';
  });
  const rows = example.queries.map((query, index) => attentionWeights(query, example.keys, { causal, queryIndex: index, temperature }));
  $('#attention-matrix').innerHTML = `<div class="matrix-row" role="row"><span class="matrix-label" role="columnheader" aria-label="Query / key">Q / K</span>${example.labels.map(label => `<span class="matrix-label" role="columnheader">${label}</span>`).join('')}</div>` + rows.map((row, index) => `<div class="matrix-row${index === queryIndex ? ' selected' : ''}" role="row"><span class="matrix-label" role="rowheader">${example.labels[index]}</span>${row.map((weight, keyIndex) => {
    const masked = causal && keyIndex > index;
    return `<span class="matrix-cell${masked ? ' masked' : ''}" role="cell" ${masked ? '' : `style="background:rgba(158,40,55,${0.04 + weight * 0.25})"`} aria-label="${example.labels[index]} to ${example.labels[keyIndex]}: ${masked ? 'masked' : `${(weight * 100).toFixed(1)} percent`}">${masked ? '—' : `${Math.round(weight * 100)}%`}</span>`;
  }).join('')}</div>`).join('');
  const weights = rows[queryIndex];
  const highest = weights.indexOf(Math.max(...weights));
  const visiblePositions = causal ? queryIndex + 1 : 4;
  $('#attention-result').textContent = `“${example.labels[queryIndex]}” can attend to ${visiblePositions} ${visiblePositions === 1 ? 'position' : 'positions'}. “${example.labels[highest]}” receives the largest weight (${Math.round(weights[highest] * 100)}%). ${causal ? 'Future positions are masked.' : 'All four positions are visible.'}`;
}
$$('[data-example]').forEach(button => button.addEventListener('click', () => {
  attentionMode = button.dataset.example;
  $('#causal-toggle').checked = attentionMode === 'text';
  $$('[data-example]').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  renderQueries(); updateAttention();
}));
$('#causal-toggle').addEventListener('change', updateAttention);
$('#temperature').addEventListener('input', updateAttention);
renderQueries(); updateAttention();

// This intentionally deterministic walkthrough demonstrates the agent protocol.
// It is labeled as a script, and never pretends to invoke an actual LLM.
const walkthrough = [
  { title: '01 / OBSERVE', text: 'Goal: find an image-classification architecture and one useful evaluation check. Available tool: search_resources.' },
  { title: '02 / ACT', code: 'search_resources({ topic: "Vision", query: "image classification" })', text: 'The controller selects a resource lookup.' },
  { title: '03 / UPDATE', code: 'result: { title: "An Image is Worth 16×16 Words", architecture: "ViT" }', text: 'Observation saved: ViT processes image patches as a sequence.' },
  { title: '04 / VERIFY', text: 'Check the source and the acceptance criteria: a named architecture, supporting evidence, and a test on held-out images.' },
  { title: '05 / STOP', text: 'Recommendation: start with a pretrained ViT. Measure accuracy on held-out images from your task and inspect failure cases.', resource: 'vit' },
];
let agentStep = 0;
$('#agent-next').addEventListener('click', () => {
  if (agentStep >= walkthrough.length) return;
  if (agentStep === 0) $('#agent-log').innerHTML = '';
  const step = walkthrough[agentStep];
  const entry = document.createElement('div'); entry.className = 'log-entry';
  entry.innerHTML = `<span class="log-title">${step.title}</span>${step.code ? `<code>${step.code}</code><br>` : ''}${step.text}${step.resource ? ` <a href="${resourceById(step.resource).url}" target="_blank" rel="noopener noreferrer"><u>Read the source ↗</u></a>` : ''}`;
  $('#agent-log').append(entry);
  $$('[data-stage]').forEach(stage => { const index = Number(stage.dataset.stage); stage.classList.toggle('current', index === agentStep); stage.classList.toggle('completed', index < agentStep); });
  agentStep += 1;
  $('#agent-progress').textContent = `${agentStep} / 5`;
  $('#agent-reset').disabled = false;
  $('#agent-next').innerHTML = agentStep === 5 ? 'Task complete <span aria-hidden="true">✓</span>' : 'Run next step <span aria-hidden="true">→</span>';
  $('#agent-next').disabled = agentStep === 5;
  $('#agent-log').scrollTop = $('#agent-log').scrollHeight;
});
$('#agent-reset').addEventListener('click', () => {
  agentStep = 0;
  $('#agent-progress').textContent = '0 / 5';
  $('#agent-log').innerHTML = '<div class="agent-empty"><span aria-hidden="true">↳</span><p>The task is ready.<br>Run the first step to inspect the workflow.</p></div>';
  $$('[data-stage]').forEach(stage => stage.classList.remove('current', 'completed'));
  $('#agent-next').innerHTML = 'Run first step <span aria-hidden="true">→</span>';
  $('#agent-next').disabled = false;
  $('#agent-reset').disabled = true;
  $('#agent-next').focus();
});

const featuredIds = ['attention', 'vit', 'clip', 'llava', 'react', 'pytorch'];
const orderedResources = [...featuredIds.map(resourceById), ...resources.filter(item => !featuredIds.includes(item.id))];
let allResources = false;
function renderResources() {
  $('#resource-grid').innerHTML = (allResources ? orderedResources : orderedResources.slice(0, 6)).map(resource => `<a class="resource" href="${resource.url}" target="_blank" rel="noopener noreferrer" aria-label="${resource.title}, ${resource.kind}, opens in a new tab"><div class="resource-top"><span>${resource.kind} · ${resource.topic}</span><span aria-hidden="true">↗</span></div><h3>${resource.title}</h3><span class="resource-author">${resource.author}</span><p>${resource.note}</p></a>`).join('');
  $('#resource-toggle').setAttribute('aria-expanded', String(allResources));
  $('#resource-toggle').innerHTML = allResources ? 'Show selected resources <span aria-hidden="true">−</span>' : `Show all ${resources.length} resources <span aria-hidden="true">+</span>`;
}
$('#resource-toggle').addEventListener('click', () => { allResources = !allResources; renderResources(); });
renderResources();
