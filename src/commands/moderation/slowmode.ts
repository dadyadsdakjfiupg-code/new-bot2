import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "slowmode",
  description: "Activer le slowmode",
  data: new SlashCommandBuilder().setName("slowmode").setDescription("Activer le slowmode")
      .addIntegerOption((option) => option.setName("seconds").setDescription("Secondes").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
