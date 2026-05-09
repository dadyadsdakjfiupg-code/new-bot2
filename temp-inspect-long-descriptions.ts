import { readdirSync, statSync } from "fs";
import { join } from "path";
import { pathToFileURL } from "url";

const workspaceRoot = process.cwd();
const commandsPath = join(workspaceRoot, "src", "commands");

const errors: Array<{ file: string; path: string; length: number; value: string }> = [];

function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full);
    } else if (stat.isFile() && (full.endsWith(".ts") || full.endsWith(".js"))) {
      inspect(full);
    }
  }
}

async function inspect(file: string) {
  try {
    const mod = await import(pathToFileURL(file).href);
    const command = mod.default;
    if (command?.data) {
      const json = command.data.toJSON();
      traverse(json, file);
    }
  } catch (e) {
    // Ignore import errors, just check the data structure
    console.error(`Error importing ${file}: ${e.message}`);
  }
}

function traverse(val: any, file: string, path = "") {
  if (typeof val === "string") {
    if (val.length > 130) {
      errors.push({ file, path, length: val.length, value: val });
    }
  } else if (Array.isArray(val)) {
    val.forEach((item, idx) => traverse(item, file, `${path}[${idx}]`));
  } else if (val && typeof val === "object") {
    for (const [k, v] of Object.entries(val)) {
      traverse(v, file, path ? `${path}.${k}` : k);
    }
  }
}

(async () => {
  await walk(commandsPath);
  for (const err of errors) {
    console.log(`${err.file}|${err.path}|${err.length}|${err.value}`);
  }
  console.log(`Found ${errors.length} long strings.`);
})();
