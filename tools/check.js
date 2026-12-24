// Checks the course content for mistakes that would break a question. Run: node tools/check.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const box = vm.createContext({});
vm.runInContext('var window = globalThis;', box);
for (const f of files.filter(f => f !== 'app.js')) vm.runInContext(read(f), box, {filename: f});
new vm.Script(read('app.js'), {filename: 'app.js'}); // syntax only
const {units, tests, alias} = vm.runInContext('({units: UNITS, tests: TESTQ, alias: ALIAS})', box);

const problems = [], bad = (where, what) => problems.push(`${where}: ${what}`);
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return 'd' + h.toString(36); }; // same as in app.js
const ids = new Map(), words = new Map();
const twice = list => new Set(list).size !== list.length;

for (const u of units) {
  for (const l of u.w.split('\n')) {
    const p = l.split('|');
    if (p.length !== 2 && p.length !== 4) bad(u.id, `a word needs Polish|English, or Polish|English|example|its English: ${l}`);
    if (words.has(p[0])) bad(u.id, `the word "${p[0]}" is already in ${words.get(p[0])}`);
    words.set(p[0], u.id);
  }
  const own = u.d.split('\n'), test = (tests[u.id] || '').split('\n').filter(Boolean);
  if (own.length < 9) bad(u.id, `has ${own.length} practice questions, at least 9 are needed to unlock its test`);
  if (test.length < 6) bad(u.id, `has ${test.length} test questions, at least 6 are needed`);
  for (const l of [...own, ...test]) {
    const p = l.split('|'), [kind, ask, answer, why, wrong, english] = p, where = `${u.id} "${ask}"`;
    if (!['c', 't', 'o'].includes(kind) || !ask || !answer || !why || p.length > 6) { bad(where, `not a valid question line: ${l}`); continue; }
    const id = hash(ask + answer);
    if (ids.has(id)) bad(where, `the same question is also in ${ids.get(id)}`);
    ids.set(id, u.id);
    if (kind === 'c' && (answer.split(';').length < 3 || twice(answer.split(';')))) bad(where, 'needs three different options');
    if (kind === 't' && wrong) { const all = [...answer.split(' / '), ...wrong.split(';')]; if (wrong.split(';').length !== 3 || twice(all)) bad(where, 'needs three wrong forms that differ from the answer'); }
    if (kind === 't' && !wrong && u.id !== 'a1-11') bad(where, 'needs three wrong forms');
    if (kind !== 'o' && !english && ask.includes('___')) bad(where, 'needs its English meaning');
  }
}
for (const id in tests) if (!units.some(u => u.id === id)) bad(id, 'has test questions but no topic');
for (const [from, to] of Object.entries(alias)) if (!ids.has(to) && !alias[to]) bad('alias.js', `${from} points to ${to}, which is not a question`);

console.log(`${units.length} topics, ${words.size} words, ${ids.size} questions`);
if (problems.length) { console.log(problems.join('\n')); process.exitCode = 1; } else console.log('No problems found.');
