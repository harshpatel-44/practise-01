import { SlashCommandBuilder } from "discord.js";

const discordCommands = [
  {
    data: new SlashCommandBuilder()
      .setName("ping")
      .setDescription("Replies with Pong!"),
    async execute(interaction) {
      await interaction.reply("Pong!");
    },
  },

  {
    data: new SlashCommandBuilder()
      .setName("create-short-link")
      .setDescription("URL Shortner"),
    async execute(interaction) {
      //Will create
      await interaction.reply("Will be available soon");
    },
  },
];

export default discordCommands;
