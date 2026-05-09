import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "help",
  description: "Affiche toutes les commandes",
  data: new SlashCommandBuilder().setName("help").setDescription("Affiche toutes les commandes"),
  async execute(interaction: ChatInputCommandInteraction) {
    const commands = Array.from((interaction.client as any).commands.values()).map((cmd: any) => `/${cmd.name} — ${cmd.description}`).sort();
      await interaction.reply({ content: commands.join("\n"), ephemeral: true });
  },
} as Command;
