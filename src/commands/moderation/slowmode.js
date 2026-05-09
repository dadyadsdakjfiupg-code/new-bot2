const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('Activer le slowmode')
    .addIntegerOption(option => option.setName('seconds').setDescription('Secondes').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    if (!interaction.channel.isTextBased()) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Commande pour salons texte.')], ephemeral: true });
    }
    const seconds = interaction.options.getInteger('seconds');
    await interaction.channel.setRateLimitPerUser(seconds);
    const embed = EmbedBuilder.success(`Slowmode réglé sur ${seconds} secondes.`);
    await interaction.reply({ embeds: [embed] });
  },
};