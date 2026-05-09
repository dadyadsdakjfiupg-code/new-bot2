import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "clearwarns",
  description: "Supprimer les warns",
  data: new SlashCommandBuilder().setName("clearwarns").setDescription("Supprimer les warns")
      .addUserOption((option) => option.setName("user").setDescription("Membre cible").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
