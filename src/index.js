const toMin=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||'');if(!m)throw new TypeError('time must be HH:MM, got '+t);return +m[1]*60+ +m[2];};
/**
 * Find conflicts in timetable entries.
 * @param {Array<{day:string,start:string,end:string,name:string}>} entries
 * @returns {Array<{day:string,a:object,b:object,overlapMinutes:number}>}
 */
export function findConflicts(entries=[]){
  const out=[];
  const list=entries.map(e=>({...e,_s:toMin(e.start),_e:toMin(e.end)}));
  for(const e of list) if(e._e<=e._s) throw new RangeError('end must be after start: '+e.name);
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
    const a=list[i],b=list[j];
    if(a.day!==b.day) continue;
    const overlap=Math.min(a._e,b._e)-Math.max(a._s,b._s);
    if(overlap>0) out.push({day:a.day,a:{name:a.name,start:a.start,end:a.end},b:{name:b.name,start:b.start,end:b.end},overlapMinutes:overlap});
  }
  return out;
}
/** Total scheduled minutes per day. */
export function minutesPerDay(entries=[]){
  const out={};
  for(const e of entries) out[e.day]=(out[e.day]||0)+(toMin(e.end)-toMin(e.start));
  return out;
}
