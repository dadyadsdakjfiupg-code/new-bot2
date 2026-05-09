const { SlashCommandBuilder } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');
const User = require('../../models/user');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warnings')
    .setDescription('Voir les warns')
    .addUserOption(option => option.setName('user').setDescription('Membre').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const userData = await User.findOne({ userId: user.id });
    if (!userData || userData.warns.length === 0) {
      return interaction.reply({ embeds: [EmbedBuilder.info(`${user.tag} n'a aucun avertissement.`)], ephemeral: true });
    }
    const embed = new EmbedBuilder()
      .setTitle(`Avertissements de ${user.tag}`)
      .setDescription(userData.warns.map((w, i) => `${i+1}. ${w.reason} - ${w.date.toLocaleDateString()}`).join('\n'))
      .setColor('Yellow');
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};