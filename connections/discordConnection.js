import { Collection, Events, MessageFlags, REST, Routes } from "discord.js";
import {
  DISCORD_CLIENT_ID,
  DISCORD_SERVER_GUILD_ID,
  DISCORD_TOKEN,
} from "../config.js";
import discordClient from "../Sevices/discordServices.js";
import discordCommands from "../utils/discordCommands.js";

const commands = [];
discordClient.commands = new Collection();

discordCommands.map(async (command) => {
  const isExistAlready = commands.some((e) => e === command.data.toJSON());
  !isExistAlready && commands.push(command.data.toJSON());
  await discordClient.commands.set(command.data.name, command);
});

const rest = new REST().setToken(DISCORD_TOKEN);

(async () => {
  try {
    console.log(
      `Started refreshing ${commands.length} application (/) commands.`,
    );
    // The put method is used to fully refresh all commands in the guild with the current set
    const data = await rest.put(
      Routes.applicationGuildCommands(
        DISCORD_CLIENT_ID,
        DISCORD_SERVER_GUILD_ID,
      ),
      { body: commands },
    );
    console.log(
      `Successfully reloaded ${data.length} application (/) commands.`,
    );
  } catch (error) {
    // And of course, make sure you catch and log any errors!
    console.error(error);
  }
})();
console.log(DISCORD_CLIENT_ID);
discordClient.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  const command = interaction.client.commands.get(interaction.commandName);
  if (!command) {
    console.error(`No command matching ${interaction.commandName} was found.`);
    return;
  }
  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "There was an error while executing this command!",
        flags: MessageFlags.Ephemeral,
      });
    } else {
      await interaction.reply({
        content: "There was an error while executing this command!",
        flags: MessageFlags.Ephemeral,
      });
    }
  }
});

// Log in to Discord with your client's token

const discordInititate = async () => {
  return discordClient.login(DISCORD_TOKEN);
};

export default discordInititate;
