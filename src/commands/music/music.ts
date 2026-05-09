import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "music",
  name: "music",
  description: "Commandes musique",
  data: new SlashCommandBuilder().setName("music").setDescription("Commandes musique")
      .addSubcommand((sub) => sub.setName("play").setDescription("Jouer de la musique").addStringOption((option) => option.setName("query").setDescription("Titre ou lien").setRequired(true)))
      .addSubcommand((sub) => sub.setName("stop").setDescription("Arrêter la musique"))
      .addSubcommand((sub) => sub.setName("skip").setDescription("Passer la musique"))
      .addSubcommand((sub) => sub.setName("queue").setDescription("Afficher la file d'attente"))
      .addSubcommand((sub) => sub.setName("pause").setDescription("Mettre en pause"))
      .addSubcommand((sub) => sub.setName("resume").setDescription("Reprendre la musique"))
      .addSubcommand((sub) => sub.setName("volume").setDescription("Régler le volume").addIntegerOption((option) => option.setName("value").setDescription("Volume 0-100").setRequired(true)))
      .addSubcommand((sub) => sub.setName("loop").setDescription("Activer/désactiver la boucle")),
  async execute(interaction: ChatInputCommandInteraction) {
    const subcommand = interaction.options.getSubcommand();
      await interaction.reply({ content: `Commande musique : ${subcommand}` });
  },
} as Command;
