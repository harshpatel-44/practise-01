import { SlashCommandBuilder } from "discord.js";

const discordCommands = [
  {
    data: new SlashCommandBuilder()
      .setName("ping")
      .setDescription("Replies with Pong!"),
    async execute(interaction) {
      console.log("first");
      await interaction.reply("Pong!");
    },
  },

  {
    data: new SlashCommandBuilder()
      .setName("create-short-link")
      .setDescription("URL Shortner"),
    async execute(interaction) {
      console.log("first", interaction, typeof interaction);
      const response = JSON.stringify(interaction);
      console.log(typeof response, response);
      await interaction.reply("Hello");
    },
  },
];

export default discordCommands;
