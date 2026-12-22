// Publishes the production build (dist/web/) to the gh-pages branch of the "origin" remote.
// GitHub Pages serves that branch. Run with: npm run deploy (it builds first).
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const git = (args, cwd) =>
  execFileSync('git', ['-c', `safe.directory=${cwd.replaceAll('\\', '/')}`, ...args], { cwd, stdio: 'pipe' }).toString().trim();

const remote = git(['remote', 'get-url', 'origin'], root);
const head = git(['rev-parse', '--short', 'HEAD'], root);
// The commit author comes from this repo's own git identity (there may be no global one).
const who = ['user.name', 'user.email'].flatMap((k) => ['-c', `${k}=${git(['config', k], root)}`]);
const tmp = mkdtempSync(join(tmpdir(), 'what-the-pages-'));
try {
  cpSync(join(root, 'dist', 'web'), tmp, { recursive: true });
  // No Jekyll processing: serve the files as they are.
  writeFileSync(join(tmp, '.nojekyll'), '');
  git(['init', '-q', '-b', 'gh-pages'], tmp);
  git(['add', '-A'], tmp);
  git([...who, 'commit', '-q', '-m', `Deploy ${head}`], tmp);
  git(['push', '-q', '-f', remote, 'gh-pages'], tmp);
  console.log(`Deployed ${head} to gh-pages`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
