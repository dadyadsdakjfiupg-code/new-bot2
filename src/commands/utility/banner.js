const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('banner')
    .setDescription('Affiche la bannière')
    .addUserOption(option => option.setName('user').setDescription('Utilisateur').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const banner = user.bannerURL({ size: 1024, dynamic: true });
    if (!banner) {
      return interaction.reply({ content: 'Cet utilisateur n\'a pas de bannière.', ephemeral: true });
    }
    const embed = new EmbedBuilder()
      .setTitle(`Bannière de ${user.tag}`)
      .setImage(banner)
      .setColor('Blue');
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};