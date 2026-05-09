const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unmute')
    .setDescription('Retirer le mute')
    .addUserOption(option => option.setName('user').setDescription('Membre à unmute').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const member = interaction.guild.members.cache.get(user.id);
    if (!member) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Membre introuvable.')], ephemeral: true });
    }
    try {
      await member.timeout(null);
      const embed = EmbedBuilder.success(`${user.tag} a été unmute.`);
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      await interaction.reply({ embeds: [EmbedBuilder.error('Erreur lors de l\'unmute.')], ephemeral: true });
    }
  },
};