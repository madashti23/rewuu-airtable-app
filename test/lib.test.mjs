import test from 'node:test';
import assert from 'node:assert/strict';

import {buildRequestFields, normalizeFormUrl} from '../frontend/lib.mjs';

test('accepts a full https feedback form link and trims spaces', () => {
    const result = normalizeFormUrl('  https://rewuu.com/f/abc123  ');
    assert.equal(result.ok, true);
    assert.equal(result.error, '');
    assert.equal(result.url, 'https://rewuu.com/f/abc123');
});

test('accepts a feedback form link with a path and query', () => {
    const result = normalizeFormUrl('https://rewuu.com/f/demo?source=airtable');
    assert.equal(result.ok, true);
    assert.equal(result.url, 'https://rewuu.com/f/demo?source=airtable');
});

test('rejects an empty value', () => {
    const result = normalizeFormUrl('   ');
    assert.equal(result.ok, false);
    assert.equal(result.url, '');
    assert.match(result.error, /Paste your Rewuu feedback form link/);
});

test('rejects a non-string value', () => {
    const result = normalizeFormUrl(null);
    assert.equal(result.ok, false);
    assert.equal(result.url, '');
});

test('rejects http links', () => {
    const result = normalizeFormUrl('http://rewuu.com/f/abc123');
    assert.equal(result.ok, false);
    assert.match(result.error, /https:\/\//);
});

test('rejects javascript links', () => {
    const result = normalizeFormUrl('javascript:alert(1)');
    assert.equal(result.ok, false);
});

test('rejects text that is not a link', () => {
    const result = normalizeFormUrl('not a link');
    assert.equal(result.ok, false);
    assert.match(result.error, /https:\/\//);
});

test('buildRequestFields returns a payload keyed by field id', () => {
    const fields = buildRequestFields('fldABC123', 'https://rewuu.com/f/demo');
    assert.deepEqual(fields, {fldABC123: 'https://rewuu.com/f/demo'});
});

test('buildRequestFields returns null without a field id', () => {
    assert.equal(buildRequestFields('', 'https://rewuu.com/f/demo'), null);
    assert.equal(buildRequestFields(null, 'https://rewuu.com/f/demo'), null);
});

test('buildRequestFields returns null for an invalid link', () => {
    assert.equal(buildRequestFields('fldABC123', 'http://rewuu.com/f/demo'), null);
    assert.equal(buildRequestFields('fldABC123', ''), null);
});
