// studio.src.html holds the JSX source; this compiles its <script type="text/babel">
// block ahead of time into studio.html so browsers don't download and run
// Babel on every page open. Run: node build-studio.js (needs @babel/core + @babel/preset-react)
const fs = require('fs');
const babel = require('@babel/core');
const src = fs.readFileSync(__dirname + '/studio.src.html', 'utf8');
const m = src.match(/<script type="text\/babel"[^>]*>([\s\S]*?)<\/script>/);
if (!m) throw new Error('babel script block not found');
const { code } = babel.transformSync(m[1], {
  presets: [['@babel/preset-react', { throwIfNamespace: false, runtime: 'classic' }]],
  compact: false, comments: false,
});
let out = src.replace(m[0], () => '<script>\n' + code.replace(/<\/script/gi, '<\\/script') + '\n</script>');
out = out.replace(/<script src="[^"]*babel-standalone[^"]*"><\/script>\n?/, '');
fs.writeFileSync(__dirname + '/studio.html', out);
console.log('studio.html built:', out.length, 'bytes');
