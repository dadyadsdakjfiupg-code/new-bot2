import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const commandsPath = join(__dirname, 'src', 'commands');
const categories = readdirSync(commandsPath);

function maxStringLength(obj: any): number {
  if (typeof obj === 'string') return obj.length;
  if (Array.isArray(obj)) return Math.max(0, ...obj.map(maxStringLength));
  if (obj && typeof obj === 'object') return Math.max(0, ...Object.values(obj).map(maxStringLength));
  return 0;
}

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
        const maxLen = maxStringLength(payload);
        if (maxLen > 80) {
          console.log(`${filePath}: maxStringLength=${maxLen}`);
        }
      }
    } catch (err) {
      console.error(`FAILED ${filePath}`, err);
    }
  }
}
