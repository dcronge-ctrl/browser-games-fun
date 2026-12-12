// Build step: inline dist/game.js into a single self-contained index.html
// (works from file://, in file previews and anywhere a lone .html is opened).
import { readFileSync, writeFileSync } from 'node:fs';
const html = readFileSync('src/index.html', 'utf8');
const js = readFileSync('dist/game.js', 'utf8').replace(/<\/script/gi, '<\\/script');
if (!html.includes('<!-- GAME_BUNDLE -->')) throw new Error('bundle marker missing in src/index.html');
writeFileSync('index.html', html.replace('<!-- GAME_BUNDLE -->', () => `<script>\n${js}\n</script>`));
console.log(`index.html written (${Math.round((html.length + js.length) / 1024)} KB)`);
