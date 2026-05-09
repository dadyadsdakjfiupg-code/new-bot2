import {
  ChatInputCommandInteraction,
  Message,
  Client,
  Collection,
} from "discord.js";

export interface Command {
  data: { toJSON(): object };
  name: string;
  aliases?: string[];
  description: string;
  cooldown?: number;
  category?: string;
  execute(
    interaction: ChatInputCommandInteraction | Message,
    args?: string[]
  ): Promise<void>;
}

export interface BotClient extends Client {
  commands: Collection<string, Command>;
  aliases: Collection<string, string>;
  prefix: string;
}

export interface MusicQueue {
  songs: Song[];
  playing: boolean;
  volume: number;
  loop: boolean;
  loopQueue: boolean;
}

export interface Song {
  title: string;
  url: string;
  duration: string;
  thumbnail: string;
  requestedBy: string;
}
