import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "roles",
  description: "Liste les rôles",
  data: new SlashCommandBuilder().setName("roles").setDescription("Liste les rôles"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
