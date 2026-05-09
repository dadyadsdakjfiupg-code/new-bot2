import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "botinfo",
  description: "Infos du bot",
  data: new SlashCommandBuilder().setName("botinfo").setDescription("Infos du bot"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
