# school-timetable-tw

Check a school timetable for time conflicts and total minutes per day.
Entries use `HH:MM` 24-hour times, matching Taiwan school schedules.

## Usage

```js
import { findConflicts, minutesPerDay } from 'school-timetable-tw';
findConflicts([
  { day: 'Mon', start: '08:00', end: '08:50', name: 'Math' },
  { day: 'Mon', start: '08:40', end: '09:30', name: 'English' },
]);
// [{ day: 'Mon', a: {...}, b: {...}, overlapMinutes: 10 }]
```

## Test

```bash
npm test
```

## License

MIT
