// Shanghai local dates from the fall-term timetable. Earlier weekend lessons
// remain historical. Only the listed venue's recurring group slots are touched.
const friday = ['12-11', '12-18', '12-25', '01-08', '01-15', '01-22'];
const earlySaturday = ['12-12', '12-19'];
const lateSaturday = [...earlySaturday, '12-26', '01-09', '01-16'];
const weekdayTerm = {first: '2026-12-01', last: '2026-12-31', venue: 'SAS'};
const weekendTerm = {first: '2026-12-11', last: '2027-01-31'};
const sundayTerm = {...weekendTerm, weekday: 0, venue: 'STCC', dates: ['12-13', '12-20']};
const slots = [
  {...weekdayTerm, weekday: 1, dates: ['12-07', '12-14'], time: '15:30–17:30'},
  {...weekdayTerm, weekday: 2, dates: ['12-01', '12-08', '12-15'], time: '15:30–17:30'},
  {...weekdayTerm, weekday: 2, dates: ['12-01', '12-08', '12-15'], time: '17:30–19:30'},
  {...weekdayTerm, weekday: 4, dates: ['12-03', '12-10'], time: '15:30–17:30'},
  {...weekendTerm, weekday: 5, venue: '井亭大厦', dates: friday, time: '15:40–17:40'},
  {...weekendTerm, weekday: 5, venue: '井亭大厦', dates: friday, time: '18:00–19:30', oldTime: '18:00–20:00'},
  {...weekendTerm, weekday: 6, venue: '古北1699', dates: earlySaturday, time: '13:00–15:00'},
  {...weekendTerm, weekday: 6, venue: '古北1699', dates: earlySaturday, time: '15:00–16:30'},
  {...weekendTerm, weekday: 6, venue: '古北1699', dates: lateSaturday, time: '16:30–18:30'},
  {...sundayTerm, time: '11:30–13:00'},
  {...sundayTerm, time: '13:30–15:00'},
  {...sundayTerm, time: '15:00–16:30'},
];

function updateDay(cell, month) {
  const [day, ...lines] = cell.value.split('\n');
  if (!/^\d{1,2}$/.test(day)) return cell;
  const date = month + '-' + day.padStart(2, '0');
  const weekday = new Date(date + 'T12:00:00Z').getUTCDay();
  const applicable = slots.filter(slot => slot.weekday === weekday && date >= slot.first && date <= slot.last);
  if (!applicable.length) return cell;

  const kept = [...lines];
  for (const slot of applicable) {
    let label;
    for (let i = kept.length - 1; i >= 0; i--) {
      const match = /^(\S+) · (.+)$/.exec(kept[i]);
      if (!match || (match[1] !== slot.time && match[1] !== slot.oldTime)) continue;
      const group = match[2];
      if (!group.startsWith(slot.venue) || !/年级|班课/.test(group) || /1v1|1-1|VIP/i.test(group)) continue;
      label = group;
      kept.splice(i, 1);
    }
    if (slot.dates.includes(date.slice(5))) {
      let title = label ?? slot.venue + ' · 班课';
      if (slot.venue === 'STCC' && !title.includes('Jump High')) title += ' · Jump High';
      kept.push(slot.time + ' · ' + title);
    }
  }
  const events = kept.filter(line => /^\d{2}:/.test(line)).sort();
  const notices = kept.filter(line => !/^\d{2}:/.test(line));
  if (events.length && !notices.length) notices.push('Limited availability');
  const lastSundayNotice = 'Schedule notice: Expected final Sunday for Jump High this term.';
  if (date === '2026-12-20' && !notices.includes(lastSundayNotice)) notices.push(lastSundayNotice);
  if (!events.length && notices.length === 1 && notices[0] === 'Limited availability') notices.pop();
  return {...cell, value: [day, ...notices, ...events].join('\n')};
}

export function applyTermEndClasses(sheets) {
  const months = {'December 2026': '2026-12', 'January 2027': '2027-01'};
  return sheets.map(sheet => {
    const month = months[sheet.title];
    if (!month) return sheet;
    return {...sheet, rows: sheet.rows.map(row => ({
      ...row, cells: row.cells.map(cell => updateDay(cell, month)),
    }))};
  });
}
