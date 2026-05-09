import { EmbedBuilder } from 'discord.js';

export const success = (description) => new EmbedBuilder().setColor('Green').setDescription(`✅ ${description}`);
export const error = (description) => new EmbedBuilder().setColor('Red').setDescription(`❌ ${description}`);
export const info = (description) => new EmbedBuilder().setColor('Blue').setDescription(`ℹ️ ${description}`);
export const warning = (description) => new EmbedBuilder().setColor('Yellow').setDescription(`⚠️ ${description}`);