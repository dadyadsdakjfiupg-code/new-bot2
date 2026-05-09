const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unlock')
    .setDescription('Déverrouiller un salon')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    if (!interaction.guild || !interaction.channel.isTextBased() || interaction.channel.isThread()) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Commande pour salons texte.')], ephemeral: true });
    }
    await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: true });
    const embed = EmbedBuilder.success('Salon déverrouillé.');
    await interaction.reply({ embeds: [embed] });
  },
};