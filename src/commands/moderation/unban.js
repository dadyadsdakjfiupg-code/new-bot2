const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Débannir un membre')
    .addStringOption(option => option.setName('userid').setDescription('ID de l\'utilisateur').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const userid = interaction.options.getString('userid');
    try {
      await interaction.guild.members.unban(userid);
      const embed = EmbedBuilder.success(`Utilisateur avec ID ${userid} débanni.`);
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      await interaction.reply({ embeds: [EmbedBuilder.error('Erreur lors du débannissement.')], ephemeral: true });
    }
  },
};