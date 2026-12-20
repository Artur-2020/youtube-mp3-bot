# YouTube MP3 Telegram bot

Telegram bot that downloads a YouTube video, converts it to MP3, and sends the file back.

It needs Node.js 22.22.2 or newer, ffmpeg, and PostgreSQL. The Docker setup provides all three.

## First-time setup

```bash
cd /var/www/youtube-mp3-bot
cp .env.example .env
```

Edit `.env` before starting:

| Variable | Purpose |
| --- | --- |
| `BOT_TOKEN` | Token from [@BotFather](https://t.me/BotFather) |
| `FREE_VIDEO_COUNT` | How many free conversions a chat can make |
| `DB_HOST` | `bot_db` when using Docker Compose, `localhost` when Postgres runs on the machine |
| `DB_PORT` | Postgres port inside the network (`5432`) |
| `DB_NAME` | Database name |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `DB_LOCAL_PORT` | Port published on the host by Docker Compose |

The app refuses to start if any of these is missing.

## Run with Docker

Development restarts the process when files in `src/` change. Production runs `npm start`. Both files use the same container names, so run only one of them.

```bash
docker compose -f docker-compose.dev.yml up -d --build
```

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

After the first build, start the existing containers without rebuilding:

```bash
docker compose -f docker-compose.dev.yml up -d
```

Useful commands, using the dev file (swap in `docker-compose.prod.yml` if that is what you started):

```bash
docker compose -f docker-compose.dev.yml ps
docker logs -f telegram-bot
docker compose -f docker-compose.dev.yml restart bot
docker compose -f docker-compose.dev.yml stop
docker compose -f docker-compose.dev.yml down
```

`down` stops the containers and keeps the database volume. Add `-v` only when you intend to delete the database data.

A healthy start prints `Database connection has been established successfully.` in `docker logs telegram-bot`.

## Run on the machine

Install Node.js 22.22.2 or newer, ffmpeg, and PostgreSQL 13. Point `DB_HOST` at `localhost`, create the database and user from `.env`, then:

```bash
npm install
npm run dev
```

`npm run dev` watches `src/` and restarts. To run it once:

```bash
npm start
```

To compile TypeScript into `dist/`:

```bash
npm run build
```

## Telegram commands

| Command | What it does |
| --- | --- |
| `/start` | Welcome message |
| `/audio` | Ask for a YouTube link, then download and send the MP3 |
| `/info` | Show how many audio files this chat has generated |
| `/help` | Show the command list and the admin contact |
