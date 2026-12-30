// 루트 요점정리 MD를 요약노트 파일로 나눕니다.
// 실행: node scripts/splitCertNotes.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const notesDir = path.join(root, 'src', 'notes');

const SOURCES = [
  { file: '04-컴활1급-요점정리.md', prefix: 'com1', group: '컴활 1급' },
  { file: '05-컴활2급-요점정리.md', prefix: 'com2', group: '컴활 2급' },
  { file: '06-웹디자인기능사-요점정리.md', prefix: 'web', group: '웹디자인기능사 필기' },
];

const EXTRAS = [
  { id: 'com1-exam', title: '시험 일정과 2027 개정', group: '컴활 1급' },
  { id: 'com2-exam', title: '시험 일정과 2027 개정', group: '컴활 2급' },
];

function cleanBody(text) {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n[^\n]{0,48}\s{2,}\d+\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function summaryOf(body) {
  const line = body
    .split('\n')
    .map((item) => item.replace(/^#+\s*/, '').trim())
    .find((item) => item.length >= 12 && !item.startsWith('>') && !item.startsWith('출처') && !item.includes('](http') && !/^[-*|`]/.test(item));
  const text = (line || body.replace(/\s+/g, ' ')).replace(/\s+/g, ' ').trim();
  return text.length > 90 ? `${text.slice(0, 90)}…` : text;
}

function splitSource({ file, prefix, group }) {
  const raw = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
  const chunks = raw.split(/\n## /).slice(1);
  const notes = [];
  let index = 0;
  for (const chunk of chunks) {
    const breakAt = chunk.indexOf('\n');
    const heading = chunk.slice(0, breakAt).trim();
    if (heading === '목차') continue;
    index += 1;
    const id = `${prefix}-${String(index).padStart(2, '0')}`;
    const existing = path.join(notesDir, `${id}.md`);
    const keepClean = ['com1-01', 'com2-01', 'web-01'].includes(id) && fs.existsSync(existing);
    const body = cleanBody(chunk.slice(breakAt + 1));
    const title = heading;
    const markdown = keepClean ? fs.readFileSync(existing, 'utf8') : `# ${title}\n\n${body}\n`;
    if (!keepClean) fs.writeFileSync(existing, markdown, 'utf8');
    notes.push({
      id,
      title,
      group,
      summary: summaryOf(body),
      length: markdown.length,
    });
  }
  return notes;
}

const notes = SOURCES.flatMap(splitSource);

for (const extra of EXTRAS) {
  const file = path.join(notesDir, `${extra.id}.md`);
  if (!fs.existsSync(file)) throw new Error(`추가 노트가 없습니다: ${extra.id}`);
  const markdown = fs.readFileSync(file, 'utf8');
  const body = markdown.replace(/^# .*\n/, '');
  notes.push({
    id: extra.id,
    title: extra.title,
    group: extra.group,
    summary: summaryOf(body),
    length: markdown.length,
  });
}

const groups = ['컴활 1급', '컴활 2급', '웹디자인기능사 필기'];
const output = `// 컴활 1급·2급, 웹디자인기능사 요약노트 목록
// 본문은 src/notes/아이디.md 입니다. scripts/splitCertNotes.mjs 가 만듭니다.

export const CERT_GROUPS = ${JSON.stringify(groups)};

export const CERT_NOTES = ${JSON.stringify(notes, null, 2)};
`;

fs.writeFileSync(path.join(root, 'src', 'data', 'certNotes.js'), output, 'utf8');
console.log(`노트 ${notes.length}편을 만들었습니다.`);
