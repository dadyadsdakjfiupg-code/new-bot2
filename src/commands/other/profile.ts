import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "profile",
  description: "Profil personnalisé",
  data: new SlashCommandBuilder().setName("profile").setDescription("Profil personnalisé")
      .addUserOption((option) => option.setName("user").setDescription("Utilisateur cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
