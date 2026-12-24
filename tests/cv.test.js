import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanCv, exampleCv, split } from '../src/cv.js';

test('damaged files are cleaned', () => {
  const cv = cleanCv({ name: 5, color: 'red;}', lang: 'xx', work: [null, { title: 'a', evil: 1 }], study: 'no', extra: 1 });
  assert.deepEqual([cv.name, cv.color, cv.lang, cv.study, 'extra' in cv], ['', '#1d63b8', 'ar', [], false]);
  assert.deepEqual(cv.work[1], { title: 'a', place: '', dates: '', details: '' });
  assert.equal(cleanCv([]), null);
  assert.deepEqual(split('a, b،ج\n'), ['a', 'b', 'ج']);
  assert.ok(exampleCv('ar').name && exampleCv('en').name);
});
