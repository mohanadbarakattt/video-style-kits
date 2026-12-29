// Run after changing a style: node build.mjs
// Puts the starter file at the end of all-in-one.md (for AIs that take one file), remakes the README gallery,
// and writes out/style-<name in Virlo Studio>.json, the entry for mbai-group.com (node scripts/toolkit.mjs add <file> in that project).
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
const read = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n'), REPO = 'mohanadbarakattt/video-style-kits', bad = [];
const styles = readdirSync('skills').map((id) => ({ id, dir: `skills/${id}`, ...JSON.parse(read(`skills/${id}/style.json`)) })).sort((a, b) => b.added.localeCompare(a.added));
mkdirSync('out', { recursive: true });
for (const s of styles) {
  for (const f of ['SKILL.md', `${s.id}.html`, 'preview.mp4', 'preview.gif', 'poster.png']) if (!existsSync(`${s.dir}/${f}`)) bad.push(`${s.dir}/${f} is missing`);
  const skill = read(`${s.dir}/SKILL.md`), whole = `${skill.trimEnd()}\n\n## The starter file: ${s.id}.html\n\n\`\`\`html\n${read(`${s.dir}/${s.id}.html`).trimEnd()}\n\`\`\`\n`;
  if (!skill.startsWith(`---\nname: ${s.id}\n`)) bad.push(`${s.id}: the skill name must match the folder`);
  writeFileSync(`${s.dir}/all-in-one.md`, whole);
  writeFileSync(`out/style-${s.virlo}.json`, JSON.stringify({ id: `style-${s.virlo}`, type: 'skill', title: `${s.title} videos`, text: s.text, project: 'Video styles', added: s.added, word: s.word, body: whole, install: `npx skills add ${REPO} --skill ${s.id}`, preview: `/previews/style-${s.virlo}.mp4`, link: { href: `https://github.com/${REPO}/tree/main/${s.dir}`, label: 'All files on GitHub' } }, null, 2));
}
const mark = /<!-- styles -->[\s\S]*<!-- \/styles -->/, readme = read('README.md');
writeFileSync('README.md', readme.replace(mark, () => `<!-- styles -->\n${styles.map((s) => `### ${s.title}\n\n<a href="${s.dir}"><img src="${s.dir}/preview.gif" width="640" alt="${s.title}: ${s.line}"></a>\n\n${s.line}\n\n\`\`\`\nnpx skills add ${REPO} --skill ${s.id}\n\`\`\`\n\n[The skill](${s.dir}/SKILL.md) · [One file for ChatGPT, Gemini or Grok](${s.dir}/all-in-one.md) · [Preview video](${s.dir}/preview.mp4) · [Make it in Virlo Studio](https://www.virlo.studio/animate?style=${s.virlo}&utm_source=github&utm_campaign=${s.word})`).join('\n\n')}\n<!-- /styles -->`));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(styles.length, 'styles OK');
