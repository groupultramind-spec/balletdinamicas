import { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

export const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { name, plan, price, utm_source, utm_campaign } = JSON.parse(event.body || "{}");

    // O Netlify injeta as variáveis de ambiente aqui
    const token = process.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = process.env.VITE_TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return { 
        statusCode: 500, 
        body: JSON.stringify({ error: "Configurações do Telegram ausentes no servidor Netlify" }) 
      };
    }

    const now = new Date();
    const date = now.toLocaleDateString('pt-BR');
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const message = `✨ **Venda Confirmada (Netlify)!**\n\n` +
                    `👤 **Cliente:** ${name}\n` +
                    `📦 **Plano:** ${plan}\n` +
                    `💰 **Valor:** R$ ${price}\n` +
                    `📢 **Origem:** ${utm_source || 'Direto'}\n` +
                    `🏷️ **Campanha:** ${utm_campaign || 'N/A'}\n` +
                    `📅 **Data:** ${date}\n` +
                    `🕒 **Hora:** ${time}\n` +
                    `✅ **Status:** Aprovado`;

    // Usando o fetch nativo do Node.js 18+
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    const result = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, result })
    };
  } catch (error: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
