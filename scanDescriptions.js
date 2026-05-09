const fs = require('fs');
const path = require('path');
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (p.endsWith('.ts')) {
      const content = fs.readFileSync(p, 'utf8');
      const regex = /\.setDescription\(([`\"])([\s\S]*?)\1\)/g;
      let match;
      while ((match = regex.exec(content)) !== null) {
        const text = match[2].replace(/\\n/g, '\\n');
        if (text.length > 130) {
          const line = content.slice(0, match.index).split('\n').length;
          console.log(`${p}:${line}:${text.length}:${text.replace(/\n/g, '\\n')}`);
        }
      }
    }
  }
}
walk('src/commands');
