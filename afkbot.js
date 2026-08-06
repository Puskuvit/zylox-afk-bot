const mineflayer = require('mineflayer');
const http = require('http');

// Render'ın zaman aşımına (timeout) uğramasını engelleyen HTTP sunucusu
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Zylox AFK Bot 7/24 Aktif!\n');
}).listen(PORT, () => {
  console.log(`🌐 HTTP Web Sunucu ${PORT} portunda başlatıldı. (Render zaman aşımı engellendi)`);
});

const BOT_USERNAME = 'zyloxafkbot';
const SERVER_IP = 'ZyloxNw.aternos.me';
const SERVER_PORT = 29318;
const PASSWORD = 'Abecigkofte';

// AFK alanına gitmek için kullanılacak komut
const TELEPORT_COMMAND = '/home afk'; 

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
    console.log(`🟢 ${BOT_USERNAME} oyuna girdi!`);
    console.log("=============================================");

    // Otomatik Giriş / Kayıt Komutları
    setTimeout(() => {
      bot.chat(`/login ${PASSWORD}`);
      bot.chat(`/register ${PASSWORD} ${PASSWORD}`);
      console.log(`💬 Giriş/Kayıt komutları iletildi.`);
    }, 2000);

    // Belirlediğin AFK Konumuna / Home'a Işınlanma
    setTimeout(() => {
      if (TELEPORT_COMMAND) {
        bot.chat(TELEPORT_COMMAND);
        console.log(`📍 Konum komutu gönderildi: ${TELEPORT_COMMAND}`);
      }
    }, 5000);
  });

  bot.on('message', (jsonMsg) => {
    const text = jsonMsg.toString().trim();
    if (text) console.log(`[CHAT] ${text}`);
  });

  // Sunucudan düşerse (veya sunucu kapanıp açılırsa) 30 saniye sonra tekrar bağlan
  bot.on('end', (reason) => {
    console.log(`🔌 Bağlantı kesildi (${reason}). 30 saniye sonra tekrar bağlanılacak...`);
    setTimeout(startBot, 30000);
  });

  bot.on('error', (err) => {
    console.log(`⚠️ Hata: ${err.message}`);
  });
}

startBot();
