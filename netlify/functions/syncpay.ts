import { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import QRCode from "qrcode";

const SYNCPAY_BASE_URL = "https://api.syncpayments.com.br/api";

export const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { action, payload, credentials } = body;

    const clientId = credentials?.clientId || process.env.VITE_SYNCPAY_CLIENT_ID;
    const clientSecret = credentials?.clientSecret || process.env.VITE_SYNCPAY_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ 
          error: "Credenciais SyncPay ausentes no ambiente",
          debug: { hasEnvId: !!process.env.VITE_SYNCPAY_CLIENT_ID, hasBodyId: !!credentials?.clientId }
        })
      };
    }

    // 1. AUTENTICAÇÃO
    const authRes = await fetch(`${SYNCPAY_BASE_URL}/partner/v1/auth-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "client_credentials"
      })
    });

    const authData: any = await authRes.json();
    const token = authData.access_token || (authData.data && authData.data.access_token);

    if (!token) {
      return { 
        statusCode: 401, 
        headers, 
        body: JSON.stringify({ error: "Falha na autenticação com SyncPay", details: authData }) 
      };
    }

    // 2. AÇÃO (create_pix ou check_status)
    let result: any;
    if (action === "create_pix") {
      const res = await fetch(`${SYNCPAY_BASE_URL}/partner/v1/cash-in`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      result = await res.json();

      // Gera o QR Code base64 se houver pix_code
      const pixCode = result.pix_code || (result.data && result.data.pix_code);
      if (pixCode) {
        result.qr_code_base64 = await QRCode.toDataURL(pixCode);
      }
    } else if (action === "check_status") {
      const transactionId = payload.transactionId || payload.identifier;
      const res = await fetch(`${SYNCPAY_BASE_URL}/partner/v1/transaction/${transactionId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      result = await res.json();
    } else {
      return { 
        statusCode: 400, 
        headers, 
        body: JSON.stringify({ error: "Ação inválida ou não suportada" }) 
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result)
    };

  } catch (error: any) {
    console.error("[SyncPay Proxy Error]", error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
