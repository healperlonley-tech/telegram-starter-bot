export function registerCommands(bot) {

  bot.command("start", (ctx) =>
    ctx.reply(
      "👋 Welcome to TikTok Saver!\n\nSend me a TikTok video link and I'll download it without a watermark.\n\nCommands:\n/start - Start bot\n/help - Help\n/ping - Check bot"
    )
  );

  bot.command("help", (ctx) =>
    ctx.reply(
      "📥 TikTok Saver Help\n\n1. Copy a TikTok video link.\n2. Send the link here.\n3. Wait while I process it.\n4. Receive your video!\n\nOnly download content you have permission to use."
    )
  );

  bot.command("ping", (ctx) =>
    ctx.reply("🏓 I'm online!")
  );

  bot.command("id", (ctx) =>
    ctx.reply(`Your ID: ${ctx.from.id}`)
  );

  bot.on("message:text", async (ctx) => {

    const url = ctx.message.text.trim();

    if (!/^https?:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//i.test(url)) {
      return ctx.reply("📥 Send me a valid TikTok video link.");
    }

    await ctx.reply("⏳ Processing your TikTok video...");

    try {

      const response = await fetch("https://www.tikwm.com/api/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          url: url,
          hd: "1"
        })
      });

      if (!response.ok) {
        throw new Error("Download service unavailable");
      }

      const result = await response.json();

      if (result.code !== 0 || !result.data) {
        throw new Error("Video unavailable");
      }

      const video = result.data.hdplay || result.data.play;

      if (!video) {
        throw new Error("Video link unavailable");
      }

      await ctx.replyWithVideo(video, {
        caption: "✅ Download successful!\n\n📥 TikTok Saver"
      });

    } catch (error) {

      console.error(error);

      await ctx.reply(
        "❌ Couldn't download this video.\n\nTry another public TikTok video link later."
      );

    }

  });

}
