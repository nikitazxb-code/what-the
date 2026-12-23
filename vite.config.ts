import { copyFileSync } from 'node:fs';
import playgamaBridge from '@playgama/bridge/vite';
import { defineConfig, type Plugin } from 'vite';

/** The Bridge reads its config from next to index.html. */
function bridgeConfig(outDir: string): Plugin {
  const file = 'playgama-bridge-config.json';
  return {
    name: 'bridge-config',
    apply: 'build',
    closeBundle: () => copyFileSync(`platforms/playgama/${file}`, `${outDir}/${file}`),
  };
}

// One folder per platform: dist/web (GitHub Pages), dist/playgama (npm run build:playgama).
export default defineConfig(({ mode }) => {
  const playgama = mode === 'playgama';
  const outDir = playgama ? 'dist/playgama' : 'dist/web';
  return {
    base: './',
    // The SDK ships inside the archive: games there may not load outside resources.
    plugins: playgama ? [playgamaBridge({ mode: 'local' }), bridgeConfig(outDir)] : [],
    build: { target: 'es2020', chunkSizeWarningLimit: 1500, outDir, emptyOutDir: true },
    server: { host: true, port: 5173 },
  };
});
