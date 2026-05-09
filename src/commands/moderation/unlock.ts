import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "unlock",
  description: "Déverrouiller un salon",
  data: new SlashCommandBuilder().setName("unlock").setDescription("Déverrouiller un salon"),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
