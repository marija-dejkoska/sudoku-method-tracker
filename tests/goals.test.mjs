import assert from 'node:assert/strict';
import { test } from 'node:test';
import {dateKey,periodStart,periodCount,sectionOf,sectionIds,isCenter,isValidId} from '../src/utils/goals.ts';
const date = new Date(2026,11,19);
const history = {'2025-12-19':10,'2026-01-01':2,'2026-12-01':3,'2026-12-13':4,'2026-12-14':5,'2026-12-19':6,'2026-12-20':99};
test('period totals respect boundaries and exclude future entries',()=>{
  assert.equal(dateKey(periodStart(date,'weekly')),'2026-12-14');
  assert.equal(periodCount(history,'daily',date),6);
  assert.equal(periodCount(history,'weekly',date),11);
  assert.equal(periodCount(history,'monthly',date),18);
  assert.equal(periodCount(history,'yearly',date),20);
});
test('all 81 cells are unique and belong to their section',()=>{
  const ids=Array.from({length:9},(_,i)=>sectionIds(i)).flat();
  assert.equal(new Set(ids).size,81);
  assert.equal(ids.filter(isCenter).length,9);
  for(let i=0;i<9;i++)for(const id of sectionIds(i)){assert.equal(sectionOf(id),i);assert.ok(isValidId(id));}
  assert.equal(isValidId('9-1'),false);
});
test('Monday starts new week; Jan 1 starts new year',()=>{
  assert.equal(dateKey(periodStart(new Date(2027,0,4),'weekly')),'2027-01-04');
  assert.equal(periodCount(history,'yearly',new Date(2027,0,1)),0);
});
