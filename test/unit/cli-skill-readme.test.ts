// L1: what ships next to the codex-buddy command line: the wrappers, the skill (Q-05) and the two READMEs (Q-06, Q-07).
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { describe, expect, test } from 'vitest';
import { USAGE } from '../../electron/cli/codex-buddy';
import { installSkill, skillDir } from '../../electron/main/skill';

const REPO = path.join(__dirname, '..', '..');
const read = (f: string) => fs.readFileSync(path.join(REPO, f), 'utf8');
const commands = [...USAGE.matchAll(/^ {2}codex-buddy (\w+)/gm)].map(m => m[1]);
const fenced = (text: string, after: string) => {
  const from = text.indexOf(after);
  expect(from, `section ${after}`).toBeGreaterThanOrEqual(0);
  return /```\n([\s\S]*?)\n```/.exec(text.slice(from))![1];
};

describe('codex-buddy 随 App 装好', () => {
  test('Q-01 Mac 和 Windows 的 codex-buddy 都用 App 自己跑 dist/cli/codex-buddy.js，打包时放进 resources/bin', () => {
    const mac = read('resources/bin/codex-buddy');
    expect(mac).toContain('exec "$APP/Contents/MacOS/CodexBuddy" --run-script "$APP/Contents/Resources/app.asar/dist/cli/codex-buddy.js" "$@"');
    expect(fs.statSync(path.join(REPO, 'resources/bin/codex-buddy')).mode & 0o111).toBeTruthy();
    const win = read('resources/bin/codex-buddy.cmd');
    expect(win).toContain('"%~dp0..\\..\\CodexBuddy.exe" --run-script "%~dp0..\\app.asar\\dist\\cli\\codex-buddy.js" %*');
    expect(win).toContain('exit /b %CLI_CODE%');
    const extra = (JSON.parse(read('package.json')) as { build: { extraResources: { from: string; to: string }[] } }).build.extraResources;
    expect(extra).toEqual(expect.arrayContaining([{ from: 'resources/bin', to: 'bin' }, { from: 'resources/skill', to: 'skill' }]));
    expect(read('electron/app.ts')).toContain("path.join(__dirname, 'cli', 'codex-buddy.js')");
    expect(commands).toEqual(['status', 'install', 'use', 'fix', 'lang', 'restart', 'restore', 'log']);
  });

  test('Q-05 skill 每次启动写到 ~/.codexbuddy/skill，旧的整个换掉；说明了每一条命令和两处位置', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cb-skill-'));
    const to = skillDir(path.join(tmp, 'home'));
    expect(to).toBe(path.join(tmp, 'home', '.codexbuddy', 'skill'));
    installSkill(path.join(tmp, 'nothing'), to);
    expect(fs.existsSync(to)).toBe(false);
    fs.mkdirSync(to, { recursive: true });
    fs.writeFileSync(path.join(to, 'old.md'), 'old');
    installSkill(path.join(REPO, 'resources'), to);
    expect(fs.readdirSync(to)).toEqual(['SKILL.md']);
    const skill = fs.readFileSync(path.join(to, 'SKILL.md'), 'utf8');
    expect(skill).toMatch(/^---\nname: codexbuddy\ndescription: .+\n---\n/);
    for (const c of commands) expect(skill).toContain(`codex-buddy ${c}`);
    expect(skill).toContain('/Applications/CodexBuddy.app/Contents/Resources/bin/codex-buddy');
    expect(skill).toContain('%LOCALAPPDATA%\\Programs\\CodexBuddy\\resources\\bin\\codex-buddy.cmd');
    expect(skill).toContain('先请用户退出 CodexBuddy');
    expect(skill).not.toMatch(/humans\s*live|CC Switch|傻瓜|搭子/i);
    fs.rmSync(tmp, { recursive: true, force: true });
  });
});

describe('README', () => {
  const en = read('README.md');
  const zh = read('README.zh-CN.md');

  test('Q-06 两份 README 开头写三种用法，安装一节给用户一段让 AI 装 App 和 skill 的话', () => {
    expect(en.indexOf('## Three ways to use it')).toBeLessThan(en.indexOf('## Install'));
    expect(zh.indexOf('## 三种用法')).toBeLessThan(zh.indexOf('## 安装'));
    for (const [text, rows] of [[en, ['| The app |', '| The `codex-buddy` command line |', '| The skill |']], [zh, ['| 图形界面 |', '| `codex-buddy` 命令行 |', '| skill |']]] as const) {
      for (const r of rows) expect(text).toContain(r);
      expect(text).toContain('`codex-buddy status / install / use / fix …`');
      for (const c of commands) expect(text).toContain(`\`codex-buddy ${c}`);
      expect(text).toContain('codex-buddy-releases/releases/latest');
      expect(text).toContain('~/.codex/skills/codexbuddy');
      expect(text).toContain('~/.claude/skills/codexbuddy');
      expect(text).toContain('~/.codexbuddy/skill');
    }
    expect(fenced(en, '## Install')).toContain('"For AI agents · Install" section of the README at https://github.com/hhwyt/codex-buddy');
    expect(fenced(zh, '## 安装')).toContain('README.zh-CN.md 里「给 AI 看 · 安装」一节');
    expect(en).toContain('## For AI agents\n');
    expect(zh).toContain('### 给 AI 看 · 安装\n');
  });

  test('Q-07 开发一节给开发者一段让 AI 配环境的话，「给 AI 看」写清步骤和规矩', () => {
    expect(fenced(en, '\n## Develop\n')).toContain('"For AI agents · Develop" section');
    expect(fenced(zh, '\n## 开发\n')).toContain('「给 AI 看 · 开发」一节');
    expect(zh).toContain('### 给 AI 看 · 开发\n');
    for (const [text, rules] of [
      [en, ['Never ask for, show or repeat API keys', 'ask the user before running either with `--yes`', 'git clone https://github.com/hhwyt/codex-buddy.git', 'npm ci', 'npm run test:cov', 'npm run check:ids', 'npm start']],
      [zh, ['不索要、不显示、不复述任何 API Key', '加 `--yes` 运行这两条之前先问用户', 'git clone https://github.com/hhwyt/codex-buddy.git', 'npm ci', 'npm run test:cov', 'npm run check:ids', 'npm start']],
    ] as const) for (const r of rules) expect(text).toContain(r);
  });
});
