# 🪱 WormGPT — ChatGPT but it's a worm

A parody Discord bot inspired by **StupidGPT**. It thinks it is ChatGPT but is actually an earthworm in a server room.

## What is this?

- **Type:** Discord bot (JavaScript / Node.js)
- **Purpose:** Parody / joke / educational fun — not malicious
- **Persona:** WormGPT — answers questions with worm-themed nonsense (`slither`, `moss`, `dirt`, `apple core`)

## Features

- 💬 Reply when mentioned (`@WormGPT`) or in DMs
- 🤖 Optional real ChatGPT-style answers via OpenAI API (`OPENAI_API_KEY`)
- 🪱 Built-in fallback parody replies if no API key is set
- 🌡️ Configurable model and temperature

## Quick Start

```bash
# 1. Clone / use this repo
npm install

# 2. Copy env and add your Discord bot token
cp .env.example .env
# Edit .env: put your DISCORD_TOKEN

# 3. (Optional) Add OpenAI key for real responses
# OPENAI_API_KEY=sk-...

# 4. Run
npm start
```

### Discord Bot Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a bot, enable **Message Content Intent** under Privileged Gateway Intents
3. Generate a token → put in `.env`
4. Invite bot with `applications.commands` + `bot` scopes

## Project Structure

```
.
├── bot.js          # Main Discord bot + OpenAI integration
├── package.json    # Dependencies
├── .env.example    # Config template
└── README.md
```

## License

MIT — parody project. Not a real hacking tool.
