const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nuke')
    .setDescription('Reset un salon')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    if (!interaction.channel.isTextBased() || interaction.channel.isThread() || !('clone' in interaction.channel)) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Commande pour salons texte.')], ephemeral: true });
    }
    const newChannel = await interaction.channel.clone();
    await interaction.channel.delete();
    await newChannel.send('Salon réinitialisé.');
    // Note: Interaction déjà supprimée, pas de reply
  },
};