const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.BOT_TOKEN || '8213304061:AAG3jZvntm76jKwde96FQkCkZjVt_VUWBQo';
const bot = new TelegramBot(TOKEN, { polling: true });

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (!text) return;

  if (text === '/start') {
    bot.sendMessage(
      chatId,
      '✨ مرحباً بك في بوت الاسم الذهبي ✨\n\n✍️ ارسل اسمك فقط وسيتم تحويله إلى اسم ذهبي متحرك (GIF)'
    );
    return;
  }

  // تحويل الاسم إلى شكل ذهبي بسيط (نص مؤقت)
  const goldName = `✨💛 ${text.split('').join(' ')} 💛✨`;

  bot.sendMessage(chatId, goldName);
});

  
