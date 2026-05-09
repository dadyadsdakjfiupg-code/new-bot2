import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "mute",
  description: "Rendre muet un membre",
  data: new SlashCommandBuilder().setName("mute").setDescription("Rendre muet un membre")
      .addUserOption((option) => option.setName("user").setDescription("Membre à rendre muet").setRequired(true))
      .addStringOption((option) => option.setName("reason").setDescription("Raison")),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
