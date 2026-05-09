import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const commandsPath = join(__dirname, 'src', 'commands');
const categories = readdirSync(commandsPath);

function maxStringInfo(obj: any, prefix = '') {
  let best = { path: prefix, length: 0, value: '' };
  if (typeof obj === 'string') {
    best = { path: prefix, length: obj.length, value: obj };
  } else if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      const info = maxStringInfo(item, `${prefix}[${index}]`);
      if (info.length > best.length) best = info;
    });
  } else if (obj && typeof obj === 'object') {
    for (const key of Object.keys(obj)) {
      const info = maxStringInfo(obj[key], prefix ? `${prefix}.${key}` : key);
      if (info.length > best.length) best = info;
    }
  }
  return best;
}

let globalBest = { file: '', path: '', length: 0, value: '' };
for (const category of categories) {
  const categoryPath = join(commandsPath, category);
  const files = readdirSync(categoryPath).filter((f) => f.endsWith('.ts') || f.endsWith('.js'));
  for (const file of files) {
    const filePath = join(categoryPath, file);
    try {
      const mod = await import(pathToFileURL(filePath).href);
      const command = mod.default;
      if (command?.data) {
        const payload = command.data.toJSON();
        const info = maxStringInfo(payload);
        if (info.length > globalBest.length) {
          globalBest = { file: filePath, path: info.path, length: info.length, value: info.value };
        }
      }
    } catch (err) {
      console.error(`FAILED ${filePath}`, err);
    }
  }
}
console.log(`GLOBAL MAX: ${globalBest.length} in ${globalBest.file} ${globalBest.path}`);
console.log(globalBest.value);
