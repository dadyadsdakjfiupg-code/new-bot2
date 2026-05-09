import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { success, error } from '../../utils/embeds.js';
import { setCooldown, getCooldown } from '../../utils/cooldowns.js';
import { logger } from '../../utils/logger.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Bannir un utilisateur')
    .addUserOption(option => option.setName('user').setDescription('Utilisateur à bannir').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Raison du ban').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const cooldown = getCooldown(interaction.user.id, 'ban');
    if (cooldown > Date.now()) {
      const remaining = Math.ceil((cooldown - Date.now()) / 1000);
      return interaction.reply({ embeds: [error(`Cooldown actif ! Réessayez dans ${remaining}s.`)], ephemeral: true });
    }
    setCooldown(interaction.user.id, 'ban', 30000);
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'Aucune raison fournie';
    try {
      await interaction.guild.members.ban(user, { reason });
      const embed = success(`${user.tag} a été banni pour : ${reason}`);
      await interaction.reply({ embeds: [embed] });
      logger.log(`${interaction.user.tag} a banni ${user.tag} pour ${reason}`);
    } catch (error) {
      console.error(error);
      await interaction.reply({ embeds: [error('Impossible de bannir cet utilisateur.')], ephemeral: true });
    }
  },
};