const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');
const User = require('../../models/user');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clearwarns')
    .setDescription('Supprimer les warns')
    .addUserOption(option => option.setName('user').setDescription('Membre').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const userData = await User.findOne({ userId: user.id });
    if (!userData || userData.warns.length === 0) {
      return interaction.reply({ embeds: [EmbedBuilder.error(`${user.tag} n'a aucun avertissement.`)], ephemeral: true });
    }
    userData.warns = [];
    await userData.save();
    const embed = EmbedBuilder.success(`Les avertissements de ${user.tag} ont été supprimés.`);
    await interaction.reply({ embeds: [embed] });
  },
};