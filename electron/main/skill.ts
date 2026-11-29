// Q-05: the skill shipped with the app (resources/skill) goes to ~/.codexbuddy/skill on every start, replacing what was
// there, so an upgrade updates it. Another AI links that folder into its own skills to learn the codex-buddy command.
import * as fs from 'node:fs';
import * as path from 'node:path';

export const skillDir = (home: string): string => path.join(home, '.codexbuddy', 'skill');

export function installSkill(resourcesDir: string, toDir: string): void {
  const from = path.join(resourcesDir, 'skill');
  if (!fs.existsSync(from)) return;
  fs.rmSync(toDir, { recursive: true, force: true });
  fs.mkdirSync(toDir, { recursive: true, mode: 0o700 });
  for (const name of fs.readdirSync(from)) fs.copyFileSync(path.join(from, name), path.join(toDir, name));
}
