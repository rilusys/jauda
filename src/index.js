import { Bot, webhookCallback } from "grammy";

export default {
  async fetch(request, env, ctx) {
    // Initialize the bot with the secret token from environment variables
    const bot = new Bot(env.BOT_TOKEN);

    // /start command
    bot.command("start", (ctx) => ctx.reply("System active."));

    // Echo back any text message
    bot.on("message:text", (ctx) => {
      ctx.reply(`Echo: ${ctx.message.text}`);
    });

    // Pass the request to grammY's webhook handler
    return webhookCallback(bot, "cloudflare-mod")(request);
  },
};