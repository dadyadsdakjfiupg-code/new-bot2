import { SlashCommandBuilder } from 'discord.js';
import { info } from '../../utils/embeds.js';
import User from '../../models/user.js';

export default {
  data: new SlashCommandBuilder()
    .setName('balance')
    .setDescription('Vérifie ton solde'),
  async execute(interaction) {
    let user = await User.findOne({ userId: interaction.user.id });
    if (!user) {
      user = new User({ userId: interaction.user.id });
      await user.save();
    }
    const embed = info(`Ton solde : ${user.balance} pièces`);
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};