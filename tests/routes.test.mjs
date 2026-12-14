import assert from 'node:assert/strict'
import { test } from 'node:test'
import { legacyDestination } from '../src/app/legacy-location.ts'

const origin = 'https://example.test'

test('legacy links migrate under both root and repository base paths', () => {
  assert.equal(legacyDestination(new URL(origin + '/#/exam'), '/'), origin + '/exam/')
  assert.equal(legacyDestination(new URL(origin + '/pe-quiz/#/statistics/'), '/pe-quiz/'),
    origin + '/pe-quiz/statistics/')
  assert.equal(legacyDestination(new URL(origin + '/pe-quiz?lang=en#/lectures/lecture-2'), '/pe-quiz/'),
    origin + '/pe-quiz/lectures/lecture-2/?lang=en')
  assert.equal(legacyDestination(new URL(origin + '/pe-quiz/#/exam?item=1'), '/pe-quiz/'),
    origin + '/pe-quiz/exam/?item=1')
  assert.equal(legacyDestination(new URL(origin + '/pe-quiz/#/'), '/pe-quiz/'), origin + '/pe-quiz/')
})

test('ordinary anchors and legacy paths outside the application are ignored', () => {
  for (const path of [
    '/pe-quiz/#review', '/pe-quiz/exam/#/statistics', '/pe-quiz/#//example.org',
    '/pe-quiz/#/../other', '/pe-quiz/#/%2e%2e/other',
  ]) {
    assert.equal(legacyDestination(new URL(origin + path), '/pe-quiz/'), undefined)
  }
})
