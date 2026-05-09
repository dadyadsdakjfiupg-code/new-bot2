a import { SlashCommandBuilder, ChatInputCommandInteraction, Message, EmbedBuilder } from "discord.js";
import { Command, BotClient } from "../../types.js";
import { Colors } from "../../utils/embeds.js";
import { checkCooldown } from "../../utils/cooldowns.js";
import { createEmbed } from "../../utils/embeds.js";

const command: Command = {
  name: "help",
  aliases: ["aide", "commandes", "h"],
  description: "Liste toutes les commandes",
  cooldown: 5,
  category: "admin",
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Liste toutes les commandes du bot !")
    .addStringOption((o) =>
      o.setName("categorie").setDescription("Catégorie à afficher").setRequired(false)
        .addChoices(
          { name: "🎮 Jeux", value: "games" },
          { name: "😂 Fun", value: "fun" },
          { name: "🎵 Musique", value: "music" },
          { name: "💰 Économie", value: "economy" },
          { name: "🧠 Social", value: "social" },
          { name: "🛠️ Admin", value: "admin" },
        )
    ),
  async execute(ctx: ChatInputCommandInteraction | Message, args?: string[]) {
    const userId = ctx instanceof Message ? ctx.author.id : ctx.user.id;
    const remaining = checkCooldown("help", userId, 5);
    if (remaining) {
      const r = { embeds: [createEmbed("⏳ Cooldown", `Attends **${remaining}s**.`, Colors.warning)] };
      if (ctx instanceof Message) { await ctx.reply(r); return; }
      await ctx.reply({ ...r, ephemeral: true }); return;
    }

    const cat = ctx instanceof ChatInputCommandInteraction
      ? ctx.options.getString("categorie")
      : args?.[0]?.toLowerCase();

    const client = ctx.client as BotClient;
    const categories: Record<string, { emoji: string; commands: string[] }> = {
      games: { emoji: "🎮", commands: [] },
      fun: { emoji: "😂", commands: [] },
      music: { emoji: "🎵", commands: [] },
      economy: { emoji: "💰", commands: [] },
      social: { emoji: "🧠", commands: [] },
      admin: { emoji: "🛠️", commands: [] },
    };

    client.commands.forEach((cmd) => {
      const c = cmd.category ?? "admin";
      if (categories[c]) categories[c].commands.push(`\`/${cmd.name}\``);
    });

    const embed = new EmbedBuilder().setTitle("📚 Aide — Bot Ultra Complet").setColor(Colors.primary).setTimestamp();

    if (cat && categories[cat]) {
      embed.setDescription(`${categories[cat].emoji} **${cat.toUpperCase()}**\n\n${categories[cat].commands.join(", ")}`);
    } else {
      embed.setDescription("**🤖 Bot Discord Ultra Complet — 100+ commandes !**\n\nUtilise `/help <categorie>` pour voir une catégorie.\n\n" +
        Object.entries(categories).map(([name, { emoji, commands }]) =>
          `${emoji} **${name.charAt(0).toUpperCase() + name.slice(1)}** — ${commands.length} commandes`
        ).join("\n")
      );
    }

    if (ctx instanceof Message) await ctx.reply({ embeds: [embed] });
    else await ctx.reply({ embeds: [embed] });
  },
};

export default command;
