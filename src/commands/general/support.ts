import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "support",
  description: "Serveur support",
  data: new SlashCommandBuilder().setName("support").setDescription("Serveur support"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: process.env.SUPPORT_URL ?? "https://discord.gg/support" });
  },
} as Command;
