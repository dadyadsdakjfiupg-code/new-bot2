import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "roleremove",
  description: "Retirer un rôle",
  data: new SlashCommandBuilder().setName("roleremove").setDescription("Retirer un rôle")
      .addUserOption((option) => option.setName("user").setDescription("Membre cible").setRequired(true))
      .addRoleOption((option) => option.setName("role").setDescription("Rôle").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
