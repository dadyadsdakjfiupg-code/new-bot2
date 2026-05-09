import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "avatar",
  description: "Affiche l’avatar",
  data: new SlashCommandBuilder().setName("avatar").setDescription("Affiche l’avatar")
      .addUserOption((option) => option.setName("user").setDescription("Utilisateur cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    const user = interaction.options.getUser("user") ?? interaction.user;
      await interaction.reply({ content: user.displayAvatarURL({ forceStatic: false, size: 1024 }) });
  },
} as Command;
