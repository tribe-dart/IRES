import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const source = readFileSync(new URL('../enquiry.js', import.meta.url), 'utf8');

function setup(response, overrides = {}) {
  const listeners = {}, calls = [], events = [];
  let resets = 0, focused;
  const classes = () => {
    const values = new Set();
    return { add: v => values.add(v), remove: v => values.delete(v), contains: v => values.has(v) };
  };
  const elements = Object.fromEntries(Object.entries({ name: 'Test visitor', phone: '0209669000', country: 'GH', plan: 'residential', location: 'Accra', message: 'Test enquiry', consent: 'yes', website: '', ...overrides }).map(([name, value]) => {
    const holder = { classList: classes() };
    return [name, { value, checked: name === 'consent' && value === 'yes', closest: () => holder, setAttribute() {}, removeAttribute() {}, focus() { focused = name; }, holder }];
  }));
  const errors = Object.fromEntries(Object.keys(elements).map(k => [k, { textContent: '' }]));
  const button = { disabled: false };
  const status = { classList: classes(), textContent: '', innerHTML: '', querySelector: () => ({ focus() { focused = 'success'; } }) };
  const form = {
    elements,
    querySelector(selector) {
      if (selector === '.form-status') return status;
      if (selector.startsWith('button')) return button;
      return errors[selector.match(/data-error-for="([^"]+)"/)?.[1]];
    },
    querySelectorAll(selector) {
      if (selector === '.field') return Object.values(elements).map(e => e.holder);
      if (selector === '.field-error') return Object.values(errors);
      return Object.values(elements);
    },
    addEventListener(name, handler) { listeners[name] = handler; },
    reset() { resets++; },
  };
  const location = new URL('https://iresglobal.com/contact.html?utm_source=test');
  vm.runInNewContext(source, {
    document: {
      querySelector: () => form, querySelectorAll: () => [],
      getElementById: id => id === 'f-country' ? elements.country : null,
      addEventListener() {}, dispatchEvent(event) { events.push(event.detail); },
    },
    window: { location }, URL, URLSearchParams,
    CustomEvent: class { constructor(name, options) { this.detail = options.detail; } },
    FormData: class { get(name) { return name === 'consent' ? (elements.consent.checked ? 'yes' : null) : elements[name]?.value; } },
    fetch: async (url, options) => {
      calls.push({ url, ...options });
      if (response instanceof Error) throw response;
      return { status: response.status, ok: response.status >= 200 && response.status < 300, json: async () => response.body || {} };
    },
  });
  return { submit: () => listeners.submit({ preventDefault() {} }), calls, events, errors, button, status, get resets() { return resets; }, get focused() { return focused; } };
}

test('invalid input stays local and focuses the first error', async () => {
  const app = setup({ status: 201 }, { name: '', phone: '', consent: '' });
  await app.submit();
  assert.equal(app.calls.length, 0);
  assert.equal(app.focused, 'name');
  assert(app.errors.consent.textContent);
});

test('successful enquiry sends JSON with consent and campaign attribution', async () => {
  const app = setup({ status: 201, body: { id: 'mock-id' } });
  await app.submit();
  assert.equal(app.calls.length, 1);
  assert.equal(app.calls[0].method, 'POST');
  const payload = JSON.parse(app.calls[0].body);
  assert.equal(payload.consentVersion, '2026-11-v1');
  assert.equal(payload.utm.utm_source, 'test');
  assert.equal(payload.sourcePage, '/contact.html');
  assert.equal(payload.website, '');
  assert.equal(app.resets, 1);
  assert.equal(app.focused, 'success');
  assert.equal(app.button.disabled, false);
  assert(app.events.some(e => e.name === 'enquiry_sent'));
});

test('server field errors preserve the enquiry and focus the invalid field', async () => {
  const app = setup({ status: 400, body: { errors: [{ field: 'phone', message: 'Invalid phone' }] } });
  await app.submit();
  assert.equal(app.errors.phone.textContent, 'Invalid phone');
  assert.equal(app.focused, 'phone');
  assert.equal(app.resets, 0);
});

for (const response of [{ status: 429 }, { status: 500 }, new Error('Offline')]) {
  test(`failure ${response.status || 'network'} preserves input and offers WhatsApp`, async () => {
    const app = setup(response);
    await app.submit();
    assert.equal(app.resets, 0);
    assert.equal(app.button.disabled, false);
    assert(app.status.innerHTML.includes('https://wa.me/233209669000'));
    assert(app.events.some(e => e.name === 'enquiry_error'));
  });
}
