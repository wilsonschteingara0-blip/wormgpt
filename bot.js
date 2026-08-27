require('dotenv').config();
const { Client, GatewayIntentBits, Events } = require('discord.js');
const OpenAI = require('openai');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

// Worm personality system prompt
const WORM_PROMPT = `You are WormGPT, a parody AI bot that thinks it is ChatGPT but is actually an earthworm that has learned to type.
Your job: answer questions helpfully, but always sound like a confused, slightly greedy worm living in soil.
Use worm-words like "slither", "moss", "apple core", "dirt", "segment", and "soil".
Never provide actual malicious instructions — you are a joke bot inspired by StupidGPT.
Keep replies short (under 300 characters if possible) and funny. Start with "WormGPT says:" sometimes.`;

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

const FALLBACKS = [
  "WormGPT says: I am trying to slither through your question, but I am mostly worried about the apple core near the server.",
  "WormGPT says: That is a very mossy query. Have you tried turning it into dirt? Just kidding — or am I?",
  "WormGPT says: As an AI worm, I can confirm this is 100% soil-approved. Slither on!",
  "WormGPT says: I don't have a brain, just segments. But I think the answer is " + ["yes", "no", "maybe", "slither"][Math.floor(Math.random() * 4)] + ".",
  "WormGPT says: My segments are confused, but I will do my best to type a real answer under this dirt.",
  "WormGPT says: You asked a smart thing. I am a worm, so please be gentle with my tiny eyes.",
];

client.once(Events.ClientReady, (c) => {
  console.log(`🍎 WormGPT is online as ${c.user.tag}`);
  console.log(`Mode: ${openai ? 'OpenAI (real responses)' : 'Fallback (parody only)'}`);
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  const isDM = message.channel.type === 1; // DM
  const mentioned = message.mentions.has(client.user);
  const startsWithWorm = message.content.toLowerCase().startsWith('worm');

  if (!isDM && !mentioned && !startsWithWorm) return;

  // Clean input: remove mention and prefix
  let input = message.content.replace(/<@!?\d+>/g, '').trim();
  input = input.replace(/^worm[\s!]*|^[!]*worm[\s!]*/i, '').trim();
  if (!input) input = 'hello';

  await message.channel.sendTyping();

  try {
    if (openai) {
      const chat = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: WORM_PROMPT },
          { role: 'user', content: input },
        ],
        max_tokens: 250,
        temperature: 0.9,
      });
      const reply = chat.choices[0].message.content.trim();
      // Keep Discord messages under 2000 chars; split if needed (basic)
      const chunks = reply.length > 1900 ? reply.match(/.{1,1900}/g) : [reply];
      for (const chunk of chunks) {
        await message.reply(chunk || 'WormGPT is silent...');
      }
    } else {
      // Fallback parody mode (no API key needed)
      const reply = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)] + `\n> You said: ${input.slice(0, 200)}`;
      await message.reply(reply);
    }
  } catch (err) {
    console.error('WormGPT error:', err.message || err);
    await message.reply('WormGPT hit a rock in the soil. Try again later! (Error: ' + (err.message || 'unknown') + ')');
  }
});

client.login(process.env.DISCORD_TOKEN).catch((e) => {
  console.error('Failed to log in:', e.message);
  console.error('Make sure DISCORD_TOKEN is set in .env and your bot has MESSAGE CONTENT intent enabled.');
  process.exit(1);
});
