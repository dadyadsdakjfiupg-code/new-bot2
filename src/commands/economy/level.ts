import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "level",
  description: "Voir son niveau",
  data: new SlashCommandBuilder().setName("level").setDescription("Voir son niveau")
      .addUserOption((option) => option.setName("user").setDescription("Utilisateur cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
