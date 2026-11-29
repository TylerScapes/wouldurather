import 'dotenv/config';
import { Client, GatewayIntentBits } from 'discord.js';
import { questions, osrsQuestions } from './questions.js';
import fetch from 'node-fetch';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('clientReady', () => {
  console.log(`Bot logged in as ${client.user.tag}`);
});

client.on('messageCreate', async message => {

  console.log('Message seen:', message.content);

  if (message.author.bot) return;

  // HELP
  if (message.content === '!help') {

    await message.reply(
`🤖 **Would U Rather Bot Commands**

🎮 Game Commands
!wyr - Random would you rather question
!wyr osrs - Random OSRS question

🎲 Fun Commands
!coinflip - Flip a coin
!roll - Roll a number

⚔️ OSRS Commands
!wiki <item> - Open OSRS Wiki page

🚀 Activity
!launch - Launch the Discord Activity

📖 Help
!help - Show this menu`
    );

  }

if (message.content.startsWith('!hiscore ')) {

  const player = message.content
    .replace('!hiscore ', '')
    .trim();

  try {

    const response = await fetch(
      `https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws?player=${encodeURIComponent(player)}`
    );

    const data = await response.text();

    const overall = data.split('\n')[0].split(',');

    const rank = overall[0];
    const level = overall[1];
    const xp = Number(overall[2]).toLocaleString();

    await message.reply(
`🏆 **${player}**

📈 Overall Level: ${level}
⭐ XP: ${xp}
🥇 Rank: ${rank}

🔗 https://secure.runescape.com/m=hiscore_oldschool/hiscorepersonal?user1=${encodeURIComponent(player)}`
);
  } catch (error) {

    console.error(error);

    await message.reply(
      '❌ Unable to retrieve hiscores right now.'
    );

  }

}

if (message.content.startsWith('!price ')) {

  const item = message.content
    .replace('!price ', '')
    .trim();

  await message.reply(
    `💰 Looking up GE price for: ${item}`
  );

}

   // COINFLIP
  if (message.content === '!coinflip') {

    const result =
      Math.random() < 0.5 ? '🪙 Heads' : '🪙 Tails';

    await message.reply(result);

  }

  // ROLL
  if (message.content === '!roll') {

    const roll =
      Math.floor(Math.random() * 100) + 1;

    await message.reply(`🎲 You rolled ${roll}`);

  }

  // REGULAR WYR
  if (message.content === '!wyr') {

    const question =
      questions[Math.floor(Math.random() * questions.length)];

    const reply = await message.reply(
      `🎮 Would you rather...\n\n🟦 ${question[0]}\n🟥 ${question[1]}`
    );

    await reply.react('1️⃣');
    await reply.react('2️⃣');

  }

  // OSRS WYR
  if (message.content === '!wyr osrs') {

    const question =
      osrsQuestions[Math.floor(Math.random() * osrsQuestions.length)];

    const reply = await message.reply(
      `⚔️ OSRS Would You Rather...\n\n🟦 ${question[0]}\n🟥 ${question[1]}`
    );

    await reply.react('1️⃣');
    await reply.react('2️⃣');

  }

  // OSRS WIKI
  if (message.content.startsWith('!wiki ')) {

    const search = message.content
      .replace('!wiki ', '')
      .trim()
      .replace(/ /g, '_');

    await message.reply(
      `📖 https://oldschool.runescape.wiki/w/${search}`
    );

  }

});

client.login(process.env.BOT_TOKEN);