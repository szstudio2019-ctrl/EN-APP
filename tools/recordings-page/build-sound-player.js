// Builds recordings.html (site root) – a local page that plays every recording in sound/, with a folder menu.
// Run again after adding recordings:  node tools/recordings-page/build-sound-player.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', 'sound');
const OUT = path.join(__dirname, '..', '..', 'recordings.html'); // served by the site at /recordings.html
const AUDIO = /\.(mp3|wav|m4a|ogg|webm)$/i;
const collator = new Intl.Collator('he', { numeric: true, sensitivity: 'base' });
// order of words in each folder as in the recordings doc (docs/doc-order.json), and the Hebrew text of each zebra recording
const readJson = f => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8')); } catch (e) { return {}; } };
const DOC_ORDER = readJson('doc-order.json');
const ZEBRA_TEXT = readJson('zebra-texts.json');

function scan(dir, rel) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const node = { name: path.basename(dir), rel, files: [], notes: [], dirs: [] };
  for (const e of entries) {
    const full = path.join(dir, e.name);
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) { if (!/^(no|מחוק|שונות)$/i.test(e.name.trim())) node.dirs.push(scan(full, r)); } // rejected / extra takes (NO, מחוק, שונות) stay off the page
    else if (AUDIO.test(e.name)) {
      const st = fs.statSync(full);
      const f = { name: e.name, rel: r, size: st.size, mtime: st.mtimeMs };
      if (ZEBRA_TEXT[r]) f.text = ZEBRA_TEXT[r];
      node.files.push(f);
    } else if (/\.txt$/i.test(e.name)) {
      node.notes.push({ name: e.name, text: fs.readFileSync(full, 'utf8') });
    }
  }
  const ord = DOC_ORDER[rel] || [];
  const op = f => { const i = ord.indexOf(f.name); return i < 0 ? 1e6 : i; };
  node.files.sort((a, b) => op(a) - op(b) || collator.compare(a.name, b.name));
  node.dirs.sort((a, b) => collator.compare(a.name, b.name));
  node.total = node.files.length + node.dirs.reduce((s, d) => s + d.total, 0);
  return node;
}

const tree = scan(ROOT, '');
// the zebra videos used on the lesson pages (assets/zebra-*), for the "הזברות" area
tree.zebras = fs.readdirSync(path.join(__dirname, '..', '..', 'assets')).filter(n => /^zebra-.*.(webm|mp4)$/i.test(n)).sort();
tree.name = 'sound';
const built = new Date().toLocaleString('he-IL');
const template = fs.readFileSync(path.join(__dirname, 'sound-player.template.html'), 'utf8');
const html = template
  .replace('/*__DATA__*/null', JSON.stringify(tree).replace(/</g, '\\u003c'))
  .replace('__BUILT__', built);
fs.writeFileSync(OUT, html);
console.log(`wrote ${OUT} – ${tree.total} recordings`);
