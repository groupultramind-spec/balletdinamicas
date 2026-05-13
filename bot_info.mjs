import fs from 'fs';

// Lê o arquivo .env
let envFile;
try {
  envFile = fs.readFileSync('.env', 'utf-8');
} catch (e) {
  console.error("❌ Arquivo .env não encontrado. Certifique-se de estar na raiz do projeto.");
  process.exit(1);
}

const tokenMatch = envFile.match(/VITE_TELEGRAM_BOT_TOKEN=(.+)/);

if (!tokenMatch || !tokenMatch[1] || tokenMatch[1] === 'YOUR_TELEGRAM_BOT_TOKEN') {
  console.error("❌ Token do Telegram não encontrado no arquivo .env");
  process.exit(1);
}

const TOKEN = tokenMatch[1].trim();
const API_URL = `https://api.telegram.org/bot${TOKEN}`;

console.log("🤖 Iniciando o bot para capturar informações...");
console.log("👉 Por favor, envie o comando /info para o seu bot (ou no grupo onde ele está).");

let lastUpdateId = 0;

async function poll() {
  try {
    const res = await fetch(`${API_URL}/getUpdates?offset=${lastUpdateId + 1}&timeout=30`);
    const data = await res.json();

    if (data.ok && data.result.length > 0) {
      for (const update of data.result) {
        lastUpdateId = update.update_id;
        
        if (update.message && update.message.text) {
          const text = update.message.text;
          const chatId = update.message.chat.id;
          const chatType = update.message.chat.type;
          const chatTitle = update.message.chat.title || update.message.chat.username || update.message.chat.first_name;
          
          if (text.startsWith('/info')) {
            console.log('\n✅ COMANDO /info RECEBIDO!');
            console.log('--- INFORMAÇÕES DO SERVIDOR/CHAT ---');
            console.log(`Tipo de Chat : ${chatType}`);
            console.log(`Nome/Título  : ${chatTitle}`);
            console.log(`💬 ID DO CHAT: ${chatId}`);
            console.log('------------------------------------\n');
            
            // Responde no próprio Telegram
            await fetch(`${API_URL}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                text: `✅ *Informações do Servidor/Chat*\n\n*ID:* \`${chatId}\`\n*Tipo:* \`${chatType}\`\n*Nome:* \`${chatTitle}\`\n\n_Copie o ID acima e coloque no seu .env_`,
                parse_mode: 'Markdown'
              })
            });
            
            console.log("✅ Resposta enviada no Telegram! (Você pode encerrar esse script apertando Ctrl+C)");
          }
        }
      }
    }
  } catch (error) {
    if (error.name !== "AbortError" && error.code !== "ECONNRESET") {
      console.error("Erro ao verificar atualizações:", error.message);
    }
  }
  
  // Chama novamente a função
  setTimeout(poll, 1000);
}

poll();
