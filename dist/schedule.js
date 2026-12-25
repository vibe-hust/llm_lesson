// Use UTC for calendar arithmetic only. The displayed clock times are always Wuhan time.
const firstMonday = '2027-02-22';
const meetings = [
  { day: 'Tuesday', offset: 1, time: '14:00–15:35', periods: '5–6' },
  { day: 'Friday', offset: 4, time: '10:10–11:50', periods: '3–4' },
];
const monthDay = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export const weekTopics = [
  'Neural networks and PyTorch',
  'Tokens, image patches and attention',
  'Inside a Transformer block',
  'Position and next-token prediction',
  'Vision Transformers and image–text retrieval',
  'Visual grounding and tool use',
  'Agent planning, memory and evidence',
  'Evaluation and system design',
];

function calendarDay(week, offset) {
  const date = new Date(firstMonday);
  date.setUTCDate(date.getUTCDate() + 7 * (week - 1) + offset);
  return date;
}

export const dateNote = `Dates are provisional and assume Week 1 starts on Monday, ${monthDay.format(calendarDay(1, 0))}, 2027.`;

export function lectureSlot(id) {
  const week = Math.ceil(id / meetings.length);
  const meeting = meetings[(id - 1) % meetings.length];
  const date = calendarDay(week, meeting.offset);
  return { ...meeting, week, iso: date.toISOString().slice(0, 10), date: monthDay.format(date) };
}

export function weekRange(week) {
  const start = calendarDay(week, 0);
  const end = calendarDay(week, 6);
  const last = start.getUTCMonth() === end.getUTCMonth() ? end.getUTCDate() : monthDay.format(end);
  return `${monthDay.format(start)}–${last}`;
}
