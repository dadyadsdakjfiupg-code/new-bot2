import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "banner",
  description: "Affiche la bannière",
  data: new SlashCommandBuilder().setName("banner").setDescription("Affiche la bannière")
      .addUserOption((option) => option.setName("user").setDescription("Utilisateur cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    const user = interaction.options.getUser("user") ?? interaction.user;
      const fetched = await user.fetch();
      const banner = fetched.bannerURL({ forceStatic: false, size: 1024 });
      await interaction.reply({ content: banner ?? "Aucune bannière détectée." });
  },
} as Command;
