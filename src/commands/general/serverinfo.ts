import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "serverinfo",
  description: "Infos du serveur",
  data: new SlashCommandBuilder().setName("serverinfo").setDescription("Infos du serveur"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
