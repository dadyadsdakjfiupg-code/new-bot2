const { SlashCommandBuilder } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Affiche la liste des commandes'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle('Help - Liste des commandes')
      .setDescription('Voici toutes les commandes disponibles :')
      .addFields(
        { name: '🛠️ Admin', value: 'setup, announce, embed, say, poll, giveaway, reroll', inline: true },
        { name: '🛡️ Moderation', value: 'ban, unban, kick, mute, unmute, warn, warnings, clearwarns, clear, slowmode, lock, unlock, nuke, nick, roleadd, roleremove', inline: true },
        { name: '🛠️ Utility', value: 'ping, userinfo, serverinfo, avatar, banner, roles, botinfo, invite, support, remind, timer, countdown, ticket, close, suggest, afk, snipe, editsnipe, weather, translate, calculator, news, profile', inline: true },
        { name: '🎉 Fun', value: '8ball, joke, quote, fact, wouldyourather, truth, dare, rps, tictactoe, hangman, hug, kiss, slap, pat, cry, laugh, meme, ship, marry, divorce, confess', inline: true },
        { name: '💰 Economy', value: 'daily, work, crime, balance, pay, shop, inventory, buy, sell, gamble, coinflip, slots, blackjack, roulette, rob', inline: true },
        { name: '🎵 Music', value: 'play, stop, skip, queue, pause, resume, volume, loop, lyrics, nowplaying', inline: true },
        { name: '📊 Leveling', value: 'level, rank, leaderboard', inline: true },
        { name: '🎌 Anime', value: 'anime, manga', inline: true },
        { name: '📈 Other', value: 'crypto, image', inline: true }
      )
      .setColor('Blue')
      .setFooter({ text: 'Utilisez /commande pour plus d\'info' });
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};