import { readdirSync } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

export default async (client) => {
  client.commands = new Map();
  const commandFolders = readdirSync(path.join(process.cwd(), 'src/commands'));
  for (const folder of commandFolders) {
    const commandFiles = readdirSync(path.join(process.cwd(), 'src/commands', folder)).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
      const filePath = path.join(process.cwd(), 'src/commands', folder, file);
      const command = await import(pathToFileURL(filePath));
      client.commands.set(command.default.data.name, command.default);
    }
  }
};