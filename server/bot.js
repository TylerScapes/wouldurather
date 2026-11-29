import 'dotenv/config';
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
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

if (message.content.startsWith('!player ')) {

  const player = message.content
    .replace('!player ', '')
    .trim();

  try {

    const response = await fetch(
      `https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws?player=${encodeURIComponent(player)}`
    );

    const data = await response.text();

    const lines = data.split('\n');

    const overall = lines[0].split(',');

    const rank = Number(overall[0]).toLocaleString();
    const level = overall[1];
    const xp = Number(overall[2]).toLocaleString();

    await message.reply(
`🏆 **${player}**

📈 Total Level: ${level}
⭐ Total XP: ${xp}
🥇 Overall Rank: ${rank}

🔗 https://secure.runescape.com/m=hiscore_oldschool/hiscorepersonal?user1=${encodeURIComponent(player)}`
    );

  } catch (error) {

    console.error(error);

    await message.reply(
      '❌ Unable to load player profile.'
    );

  }

}


if (message.content.startsWith('!debugkc ')) {

  const player = message.content
    .replace('!debugkc ', '')
    .trim();

  const response = await fetch(
    `https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws?player=${encodeURIComponent(player)}`
  );

  const data = await response.text();

  const lines = data.split('\n');

  let output = '';

  for (let i = 60; i < 90; i++) {
    output += `${i}: ${lines[i]}\n`;
  }

  console.log(output);

  await message.reply(
    '✅ KC data dumped to terminal.'
  );

}


if (message.content.startsWith('!kc ')) {

  const args = message.content
    .replace('!kc ', '')
    .trim()
    .split(' ');

  if (args.length < 2) {
    await message.reply(
      'Usage: !kc <player> <boss>\nExample: !kc zezima vorkath'
    );
    return;
  }

  const player = args.slice(0, -1).join(' ');
  const boss = args[args.length - 1].toLowerCase();

  const bossIndexes = {
    vorkath: 69,
    zulrah: 68,
    vardorvis: 78,
    whisperer: 79,
    leviathan: 77,
    duke: 76
  };

  if (!bossIndexes[boss]) {
    await message.reply(
      'Supported bosses: vorkath, zulrah, vardorvis, whisperer, leviathan, duke'
    );
    return;
  }

  try {

    const response = await fetch(
      `https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws?player=${encodeURIComponent(player)}`
    );

    const data = await response.text();

    const lines = data.split('\n');

    const bossData = lines[bossIndexes[boss]].split(',');

    const rank = bossData[0];
    const kc = bossData[1];

await message.reply(
`⚔️ **${boss.toUpperCase()} KC**

👤 Player: ${player}

💀 Kill Count: ${Number(kc).toLocaleString()}
🏆 Rank: ${Number(rank).toLocaleString()}`
);

  } catch (error) {

    console.error(error);

    await message.reply(
      '❌ Unable to retrieve KC data.'
    );

  }

}

if (message.content.startsWith('!boss ')) {

  const boss = message.content
    .replace('!boss ', '')
    .trim()
    .replace(/ /g, '_');

  await message.reply(
    `⚔️ Boss Guide:\nhttps://oldschool.runescape.wiki/w/${boss}`
  );

}

if (message.content.startsWith('!price ')) {

  const item = message.content
    .replace('!price ', '')
    .trim();

  await message.reply(
    `💰 Looking up GE price for: ${item}`
  );

}

if (message.content.startsWith('!price ')) {

  const item = message.content
    .replace('!price ', '')
    .trim()
    .toLowerCase();

  try {

    const mappingResponse = await fetch(
      'https://prices.runescape.wiki/api/v1/osrs/mapping',
      {
        headers: {
          'User-Agent': 'WouldURatherBot'
        }
      }
    );

    const mapping = await mappingResponse.json();

    const foundItem = mapping.find(
      x => x.name.toLowerCase() === item
    );

    if (!foundItem) {
      await message.reply(`❌ Item not found: ${item}`);
      return;
    }

    const pricesResponse = await fetch(
      'https://prices.runescape.wiki/api/v1/osrs/latest',
      {
        headers: {
          'User-Agent': 'WouldURatherBot'
        }
      }
    );

    const prices = await pricesResponse.json();

    const itemPrice = prices.data[foundItem.id];

    if (!itemPrice) {
      await message.reply(`❌ No price data found for ${foundItem.name}`);
      return;
    }

    await message.reply(
`💰 **${foundItem.name}**

📈 High: ${itemPrice.high.toLocaleString()} gp
📉 Low: ${itemPrice.low.toLocaleString()} gp

🆔 Item ID: ${foundItem.id}`
    );

  } catch (error) {

    console.error(error);

    await message.reply(
      `❌ Error: ${error.message}`
    );

  }

}

if (message.content.startsWith('!guide ')) {

  const quest = message.content
    .replace('!guide ', '')
    .trim();

  try {

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=osrs+${encodeURIComponent(quest)}+guide&type=video&maxResults=1&key=${YOUTUBE_API_KEY}`
    );

    const data = await response.json();

    if (!data.items || data.items.length === 0) {

      await message.reply(
        `❌ No guide found for "${quest}"`
      );

      return;
    }

    const video = data.items[0];

    const title = video.snippet.title;

    const videoUrl =
      `https://www.youtube.com/watch?v=${video.id.videoId}`;

    const wikiUrl =
      `https://oldschool.runescape.wiki/w/${quest.replace(/ /g, '_')}`;

    await message.reply(
`📖 ${quest}

🎥 ${title}
${videoUrl}

📚 Wiki:
${wikiUrl}`
    );

  } catch (error) {

    console.error(error);

    await message.reply(
      `❌ Error: ${error.message}`
    );

  }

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