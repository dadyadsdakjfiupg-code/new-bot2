import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "balance",
  description: "Voir argent",
  data: new SlashCommandBuilder().setName("balance").setDescription("Voir argent")
      .addUserOption((option) => option.setName("user").setDescription("Utilisateur cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
