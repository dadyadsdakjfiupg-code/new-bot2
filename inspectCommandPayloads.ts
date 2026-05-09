import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const commandsPath = join(__dirname, 'src', 'commands');

const categories = readdirSync(commandsPath);

function findLongStrings(obj: any, prefix = ''): Array<{ path: string; value: string }> {
  const results: Array<{ path: string; value: string }> = [];
  if (typeof obj === 'string') {
    if (obj.length > 100) results.push({ path: prefix, value: obj });
  } else if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      results.push(...findLongStrings(item, `${prefix}[${index}]`));
    });
  } else if (obj && typeof obj === 'object') {
    for (const key of Object.keys(obj)) {
      results.push(...findLongStrings(obj[key], prefix ? `${prefix}.${key}` : key));
    }
  }
  return results;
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
        const longStrings = findLongStrings(payload);
        if (longStrings.length > 0) {
          console.log(`FILE: ${filePath}`);
          for (const item of longStrings) {
            console.log(`  ${item.path} (${item.value.length}): ${item.value}`);
          }
        }
      }
    } catch (err) {
      console.error(`FAILED ${filePath}`, err);
    }
  }
}
