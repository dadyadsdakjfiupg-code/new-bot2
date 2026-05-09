import { readdirSync } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

export default async (client) => {
  const eventFiles = readdirSync(path.join(process.cwd(), 'src/events')).filter(file => file.endsWith('.js'));
  for (const file of eventFiles) {
    const filePath = path.join(process.cwd(), 'src/events', file);
    const event = await import(pathToFileURL(filePath));
    if (event.default.once) {
      client.once(event.default.name, (...args) => event.default.execute(...args, client));
    } else {
      client.on(event.default.name, (...args) => event.default.execute(...args, client));
    }
  }
};