import {
    Client,
    Events,
    GatewayIntentBits
} from "discord.js";

const discordClient = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessages,
  ],
});
discordClient.once(Events.ClientReady, (message) => {
  console.log(`BOT: I'm Ready! Logged In`);
});

discordClient.on(Events.MessageCreate, (message) => {
  console.log(`Ready! Logged`);
  console.log(message.content);
  if (!message.author.bot) {
    message.reply("I'm Node Bot");
  }
});


export default discordClient;
