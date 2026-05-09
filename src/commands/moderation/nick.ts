import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "nick",
  description: "Changer le pseudo",
  data: new SlashCommandBuilder().setName("nick").setDescription("Changer le pseudo")
      .addUserOption((option) => option.setName("user").setDescription("Membre cible").setRequired(true))
      .addStringOption((option) => option.setName("nickname").setDescription("Nouveau pseudo").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
