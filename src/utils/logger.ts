import fs from 'fs';
import path from 'path';

type LoggerMessage = string | Record<string, unknown> | Error;

type LogLevel = 'LOG' | 'INFO' | 'WARN' | 'ERROR';

const writeLog = (level: LogLevel, message: LoggerMessage) => {
  const formatted = typeof message === 'object' ? JSON.stringify(message, Object.getOwnPropertyNames(message), 2) : message;
  const logMessage = `[${new Date().toISOString()}] [${level}] ${formatted}\n`;
  fs.appendFileSync(path.join(process.cwd(), 'logs.txt'), logMessage);
  if (level === 'ERROR') console.error(formatted);
  else console.log(formatted);
};

export const logger = {
  log: (message: LoggerMessage) => writeLog('LOG', message),
  info: (message: LoggerMessage) => writeLog('INFO', message),
  warn: (message: LoggerMessage) => writeLog('WARN', message),
  error: (message: LoggerMessage, context?: string) => writeLog('ERROR', context ? `${context} ${typeof message === 'object' ? JSON.stringify(message) : message}` : message),
};