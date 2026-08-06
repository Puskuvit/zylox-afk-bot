const mineflayer = require('mineflayer');

const BOT_USERNAME = 'zyloxafkbot';
const SERVER_IP = 'ZyloxNw.aternos.me';
const SERVER_PORT = 29318;
const PASSWORD = 'Abecigkofte';

function startBot() {
  console.log(`🔄 [${BOT_USERNAME}] Bulut/AFK sistemi başlatılıyor...`);

  const bot = mineflayer.createBot({
    host: SERVER_IP,
    port: SERVER_PORT,
    username: BOT_USERNAME,
    version: false,
    checkTimeoutInterval: 30 * 1000
  });

  bot.once('spawn', () => {
    console.log("\n=============================================");
    console.log(`🟢 ${BOT_USERNAME} oyuna girdi! Su alanında AFK bekleniyor.`);
    console.log("=============================================");

    // Otomatik Giriş / Kayıt Komutları
    setTimeout(() => {
      bot.chat(`/login ${PASSWORD}`);
      bot.chat(`/register ${PASSWORD} ${PASSWORD}`);
      console.log(`💬 Giriş/Kayıt komutları iletildi.`);
    }, 2000);
  });

  bot.on('message', (jsonMsg) => {
    const text = jsonMsg.toString().trim();
    if (text) console.log(`[CHAT] ${text}`);
  });

  // Sunucudan düşerse veya Aternos kapanırsa 30 saniye sonra tekrar dene
  bot.on('end', (reason) => {
    console.log(`🔌 Bağlantı kesildi (${reason}). 30 saniye sonra tekrar bağlanılacak...`);
    setTimeout(startBot, 30000);
  });

  bot.on('error', (err) => {
    console.log(`⚠️ Hata: ${err.message}`);
  });
}

startBot();
