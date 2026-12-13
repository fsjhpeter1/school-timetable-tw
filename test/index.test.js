import test from 'node:test'; import assert from 'node:assert/strict';
import {findConflicts,minutesPerDay} from '../src/index.js';
const tt=[{day:'Mon',start:'08:00',end:'08:50',name:'Math'},{day:'Mon',start:'08:40',end:'09:30',name:'English'},{day:'Tue',start:'08:00',end:'08:50',name:'Chinese'}];
test('detects overlap on same day only',()=>{const c=findConflicts(tt);assert.equal(c.length,1);assert.equal(c[0].overlapMinutes,10);});
test('back-to-back is not a conflict',()=>assert.equal(findConflicts([{day:'Mon',start:'08:00',end:'08:50',name:'A'},{day:'Mon',start:'08:50',end:'09:40',name:'B'}]).length,0));
test('minutes per day',()=>assert.deepEqual(minutesPerDay(tt),{Mon:100,Tue:50}));
test('invalid entry throws',()=>assert.throws(()=>findConflicts([{day:'Mon',start:'09:00',end:'08:00',name:'X'}])));
