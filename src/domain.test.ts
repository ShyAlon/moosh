import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filterEvents,periodStart,type LifeEvent} from './domain.ts';
const events:LifeEvent[]=[{id:'1',title:'Meeting',description:'Felt anxious',timestamp:'2026-10-05T12:00:00Z',labels:['Panic Attack']},{id:'2',title:'Cake',description:'Lovely',timestamp:'2026-12-05T12:00:00Z',labels:['Sweet treat']},{id:'3',title:'Earlier',description:'',timestamp:'2026-01-01T12:00:00Z',labels:['Panic Attack']}];
test('four-month label count includes matching events only',()=>{assert.equal(filterEvents(events,'','Panic Attack',periodStart('4m',new Date('2026-12-12T12:00:00Z')),new Date('2026-12-12T12:00:00Z')).length,1)});
test('search matches description and labels without case sensitivity',()=>{assert.equal(filterEvents(events,'ANXIOUS','',new Date(0)).length,1);assert.equal(filterEvents(events,'sweet','',new Date(0)).length,1)});
test('range boundaries and newest-first ordering',()=>{assert.deepEqual(filterEvents(events,'','',new Date('2026-10-05T12:00:00Z'),new Date('2026-12-05T12:00:00Z')).map(e=>e.id),['2','1'])});
