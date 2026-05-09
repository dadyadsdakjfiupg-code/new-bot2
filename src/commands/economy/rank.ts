import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "rank",
  description: "Voir son rank",
  data: new SlashCommandBuilder().setName("rank").setDescription("Voir son rank")
      .addUserOption((option) => option.setName("user").setDescription("Utilisateur cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
