const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('invite')
    .setDescription('Lien d’invitation'),
  async execute(interaction) {
    const invite = await interaction.channel.createInvite({ maxAge: 0, maxUses: 0 });
    const embed = new EmbedBuilder()
      .setTitle('Lien d\'invitation')
      .setDescription(`[Clique ici pour inviter](${invite.url})`)
      .setColor('Green');
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};