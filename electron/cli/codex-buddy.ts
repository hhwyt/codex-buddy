// `codex-buddy` (Q-01..Q-04): the command line the user's AI uses to look after CodexBuddy. It runs the window's own
// services (main/services.ts), so a switch from here is the same switch as a click on a card. Output: a table, then the
// conclusion on the last line. Exit code: 0 done, 1 not done (the conclusion says what to do), 2 usage.
// What needs the user stays with the user: scanning a login code, paying, confirming a restart or a restore.
import { PROVIDERS } from '../core/providers';
import type { StepEvent } from '../core/types';
import type { Handlers } from '../main/ipc';
import type { CardView, Outcome, StepView } from '../main/ipc-contract';
import type { BrowserDriver } from '../vendors/types';

export const USAGE = `用法：
  codex-buddy status             一张表：Codex 装没装、正在用哪家哪个模型、各家登录过没有、界面语言
  codex-buddy install            装 Codex（装过就跳过）
  codex-buddy use [厂商]         切到这一家；不带参数列出能切的
  codex-buddy fix                一键修复：重写正在用的这一家的配置
  codex-buddy lang zh|en         汉化版 / 英文原版
  codex-buddy restart [--yes]    重启 ChatGPT 让配置生效；没开着就打开它
  codex-buddy restore [--yes]    一键还原；不带 --yes 只列出会做的事
  codex-buddy log                最近的日志（Key 已打码）`;

/** The services the command line drives: the window's own (main/services.ts) */
export interface CliServices {
  handlers: Handlers;
  versionAllowed(): Promise<boolean>;
}
export interface CliIo {
  out(text: string): void;
  /** Q-03: the CodexBuddy window is open (its copy of the settings would overwrite ours) */
  appRunning(): boolean;
  steps: StepRecorder;
}

/** Step events of the command in flight, in order, the last state of each step */
export interface StepRecorder { emit(event: string, payload: unknown): void; take(): StepEvent[] }
export function stepRecorder(): StepRecorder {
  let steps = new Map<string, StepEvent>();
  return {
    emit: (event, payload) => {
      if (event !== 'step') return;
      const { flow: _flow, ...e } = payload as StepView;
      steps.set(e.id, e);
    },
    take: () => { const out = [...steps.values()]; steps = new Map(); return out; },
  };
}

/** No right-side browser on the command line: a login that would need one counts as closed (= cancelled) */
export const NO_BROWSER: BrowserDriver & { close(): void } = {
  open: async () => undefined, url: () => '', evaluate: async () => { throw new Error('no browser'); },
  waitForResponse: async () => { throw new Error('no browser'); }, waitForUrl: async () => false,
  setMode: () => undefined, hasCookie: async () => false, close: () => undefined,
};

/** Q-03: app.pid names a live process other than this one */
export function appAlive(pidText: string | null, self: number, alive: (pid: number) => boolean): boolean {
  const pid = Number(pidText);
  return Number.isSafeInteger(pid) && pid > 0 && pid !== self && alive(pid);
}

const cellWidth = (s: string) => [...s].reduce((n, c) => n + (c.codePointAt(0)! > 0x2e7f ? 2 : 1), 0);
/** Columns two spaces apart, each padded to its widest cell (CJK counts double) */
export function table(rows: string[][]): string {
  const widths = rows[0].map((_, i) => Math.max(...rows.map(r => cellWidth(r[i] ?? ''))));
  return rows.map(r => r.map((c, i) => c + ' '.repeat(widths[i] - cellWidth(c))).join('  ').trimEnd()).join('\n');
}
const MARK = { done: '✓', fail: '✕', start: '…' } as const;

const official = (v: string) => !!PROVIDERS.find(p => p.id === v)?.officialAccount;
const builtin = (v: string) => PROVIDERS.some(p => p.id === v);
const RESTART = '先问用户，同意后运行 codex-buddy restart --yes';
const LAST_LOG_LINES = 100;

/** Runs one command and returns the exit code */
export async function runCli(argv: string[], svc: CliServices, io: CliIo): Promise<number> {
  const h = svc.handlers as Required<Handlers>;
  const [cmd, ...rest] = argv;
  const yes = rest.includes('--yes');
  const say = (body: string[], conclusion: string, code: number) => {
    io.out([...body, ...(body.length ? [''] : []), `结论：${conclusion}`].join('\n'));
    return code;
  };
  const stepsTable = () => { const s = io.steps.take(); return s.length ? [table(s.map(e => [e.text, MARK[e.state]]))] : []; };
  /** What to tell the user once the settings changed (restartRequired / openRequired from services.ts) */
  const applied = (done: string, r: Outcome) =>
    r.restartRequired ? `${done}。ChatGPT 正开着，重启后生效：${RESTART}` : r.openRequired ? `${done}，打开 ChatGPT 就能用（codex-buddy restart 会打开它）` : done;
  const cardOf = (cards: CardView[], name: string) => cards.find(c => c.vendor === name.toLowerCase() || c.name.toLowerCase() === name.toLowerCase());
  const login = (c: CardView, signedIn: boolean) =>
    (c.keyTail ? `sk-••••${c.keyTail}` : official(c.vendor) && signedIn ? '已登录' : '没登录过');
  const vendorRows = (cards: CardView[], active: string | null, signedIn: boolean): string[][] => cards.map(c => [
    c.vendor, c.name, login(c, signedIn), [c.vendor === active ? '← 正在用' : '', c.cloneMade ? '有分身' : '', c.note ?? ''].filter(Boolean).join('  '),
  ]);

  // Q-03: commands that change the settings wait until the window is closed
  const writes: Record<string, boolean> = { install: true, use: !!rest[0], fix: true, lang: true, restore: yes };
  if (writes[cmd ?? ''] && io.appRunning()) {
    return say(['CodexBuddy 开着，两边同时改设置会互相覆盖。'], '先请用户退出 CodexBuddy，再运行这条命令', 1);
  }
  switch (cmd) {
    case 'status': {
      const s = await h['app:state']();
      const w = await h['wallet:get']();
      const active = w.cards.find(c => c.vendor === w.active) ?? null;
      const rows: string[][] = [
        ['CodexBuddy', s.version],
        ['Codex', s.codexInstalled ? (s.codexRunning ? '已装好，ChatGPT 开着' : '已装好') : '没装'],
        ['正在用', active ? `${active.name} · ${active.model ?? '默认模型'}` : '还没选'],
        ['界面', s.zh.on ? '汉化版' : '英文原版'],
        ...(s.restartRequired ? [['待重启', '是，重启 ChatGPT 后生效']] : []),
      ];
      const body = [table(rows), '', table(vendorRows(w.cards, w.active, w.openaiSignedIn))];
      if (!(await svc.versionAllowed())) {
        return say(body, s.upgradeRequired ? `要先升级 CodexBuddy 到 ${s.upgradeRequired.version}：请用户打开 CodexBuddy 点「立即升级」` : '连不上网，CodexBuddy 要联网才能用', 1);
      }
      if (!s.codexInstalled) return say(body, '还没装 Codex，运行 codex-buddy install', 1);
      if (!active) return say(body, '还没选模型，运行 codex-buddy use 看能切哪几家', 1);
      return say(body, s.restartRequired ? `设置改过了，重启 ChatGPT 后生效：${RESTART}` : `正在用 ${active.name}，可以打开 ChatGPT 用了`, 0);
    }
    case 'install': {
      const r = await h['install:run']();
      return say(stepsTable(), r.ok ? 'Codex 装好了，下一步 codex-buddy use <厂商>' : `没装好：${r.reason ?? ''}`, r.ok ? 0 : 1);
    }
    case 'use': {
      const w = await h['wallet:get']();
      const list = table(vendorRows(w.cards, w.active, w.openaiSignedIn));
      if (!rest[0]) return say([list], '选一家，运行 codex-buddy use <厂商>（第一列）', 0);
      const card = cardOf(w.cards, rest[0]);
      if (!card) return say([`没有「${rest[0]}」这一家。能切的：`, list], '用第一列的名字再运行一次', 2);
      if (builtin(card.vendor) && !official(card.vendor) && !card.keyTail) {
        return say([`${card.name} 还没登录过，第一次要在 CodexBuddy 里扫码登录（只有用户本人能扫）。`],
          `请用户打开 CodexBuddy，点「${card.name}」这张卡扫码；之后就能用 codex-buddy use ${card.vendor} 切换`, 1);
      }
      const r = await h['switch:start']({ vendor: card.vendor });
      const body = stepsTable();
      if (r.ok) return say(body, applied(`已切到 ${card.name}`, r), 0);
      return say(body, r.kind === 'codex-missing' ? '没找到 Codex，运行 codex-buddy install' : `没切换成功：${r.reason ?? ''}`, 1);
    }
    case 'fix': {
      const r = await h['codex:repair']();
      const body = stepsTable();
      if (r.ok) return say(body, applied('修好了', r), 0);
      if (r.kind === 'codex-missing') return say(body, '没找到 Codex，运行 codex-buddy install', 1);
      return say(body, `没修好：${r.reason ?? ''}`, 1);
    }
    case 'lang': {
      if (rest[0] !== 'zh' && rest[0] !== 'en') return say([USAGE], '写 codex-buddy lang zh 或 codex-buddy lang en', 2);
      const r = await h['zh:set']({ on: rest[0] === 'zh' });
      return say(stepsTable(), r.ok ? applied(`已换成${rest[0] === 'zh' ? '汉化版' : '英文原版'}`, r) : `没换成：${r.reason ?? ''}`, r.ok ? 0 : 1);
    }
    case 'restart': {
      const { codexRunning } = await h['app:state']();
      if (codexRunning && !yes) return say(['这会关掉 ChatGPT 再打开，正在进行的任务会中断。'], RESTART, 1);
      const r = codexRunning ? await h['codex:restart']() : await h['codex:open']({});
      return say([], r.ok ? (codexRunning ? '已重启 ChatGPT' : '已打开 ChatGPT') : r.reason ?? '没打开 ChatGPT', r.ok ? 0 : 1);
    }
    case 'restore': {
      if (!yes) {
        const { lines } = await h['restore:plan']();
        return say(['一键还原会做这些事（聊天记录保留）：', ...lines.map(l => `- ${l}`)], '先把上面几件事告诉用户，同意后运行 codex-buddy restore --yes', 1);
      }
      const r = await h['restore:run']();
      return say(stepsTable(), r.ok ? '已还原，聊天记录保留' : `没还原完：${r.reason ?? ''}`, r.ok ? 0 : 1);
    }
    case 'log': {
      const { text } = await h['install:log']();
      const lines = text.trimEnd().split('\n').filter(Boolean).slice(-LAST_LOG_LINES);
      return say(lines, lines.length ? `以上是最近 ${lines.length} 行日志，Key 已打码` : '还没有日志', 0);
    }
    default:
      io.out(USAGE);
      return 2;
  }
}
