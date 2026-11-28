// Smoke test: run the page (built index.html) in jsdom, simulate typing + autofill.
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');

const html = fs.readFileSync(process.argv[2] || 'index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(String(e))) errors.push(String(e)); });
vc.on('error', (...a) => errors.push(a.join(' ')));

const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  url: 'https://example.org/',
  pretendToBeVisual: true,
  virtualConsole: vc
});

const { window } = dom;
const d = window.document;

function fail(msg) { console.error('FAIL: ' + msg); process.exit(1); }
function fireInput(el) {
  el.dispatchEvent(new window.Event('input', { bubbles: true }));
  el.dispatchEvent(new window.Event('change', { bubbles: true }));
}

setTimeout(() => {
  // 1. Page generated call sections (script ran fully)
  if (!d.getElementById('p-samhsa')) fail('generated call pages missing');

  // 2. New fields exist
  if (!d.getElementById('f0') || !d.getElementById('f9')) fail('first/last name fields missing');
  if (!d.getElementById('f10') || !d.getElementById('f11')) fail('email/phone fields missing');

  // 3. Simulate typing first name, autofill-style email + phone
  d.getElementById('f0').value = 'John';
  fireInput(d.getElementById('f0'));
  d.getElementById('f9').value = 'Smith';
  fireInput(d.getElementById('f9'));
  d.getElementById('f10').value = 'john@example.com';
  fireInput(d.getElementById('f10'));
  d.getElementById('f11').value = '555-1234';
  fireInput(d.getElementById('f11'));

  const st = JSON.parse(window.localStorage.getItem('ob'));
  if (st.f_first !== 'John') fail('f_first not saved: ' + JSON.stringify(st));
  if (st.f_last !== 'Smith') fail('f_last not saved');
  if (st.f_name !== 'John Smith') fail('combined f_name wrong: ' + st.f_name);
  if (st.f_email !== 'john@example.com') fail('f_email not saved');
  if (st.f_phone !== '555-1234') fail('f_phone not saved');
  if (st.fs_done) fail('fs_done set while form ID is placeholder (should not send yet)');

  // 4. Navigate to a call page; the "say this" template should show the name
  window.location.hash = '#/samhsa';
  setTimeout(() => {
    const tpl = d.querySelector('#p-samhsa .say');
    if (!tpl || tpl.innerHTML.indexOf('John Smith') === -1) fail('template not filled with name');
    if (errors.length) fail('page errors: ' + errors.join(' | '));
    console.log('PASS: ' + (process.argv[2] || 'index.html') + ' — fields save, name combines, templates fill, no errors');
    process.exit(0);
  }, 300);
}, 300);
