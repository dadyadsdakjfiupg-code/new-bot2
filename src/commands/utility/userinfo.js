const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Infos d’un utilisateur')
    .addUserOption(option => option.setName('user').setDescription('Utilisateur').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const member = interaction.guild.members.cache.get(user.id);
    const embed = new EmbedBuilder()
      .setTitle(`Infos de ${user.tag}`)
      .setThumbnail(user.displayAvatarURL())
      .addFields(
        { name: 'ID', value: user.id, inline: true },
        { name: 'Créé le', value: user.createdAt.toLocaleDateString(), inline: true },
        { name: 'Rejoint le', value: member ? member.joinedAt.toLocaleDateString() : 'N/A', inline: true },
        { name: 'Rôles', value: member ? member.roles.cache.map(r => r.name).join(', ') || 'Aucun' : 'N/A', inline: false }
      )
      .setColor('Blue');
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};