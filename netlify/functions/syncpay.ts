import { Handler } from "@netlify/functions";

const SYNCPAY_BASE_URL = "https://api.syncpayments.com.br/api";

export const handler: Handler = async (event) => {
  // Configurações CORS para permitir que o frontend chame a função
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
    const path = event.path.replace("/.netlify/functions/syncpay", "");
    const url = `${SYNCPAY_BASE_URL}${path}`;

    const clientId = process.env.VITE_SYNCPAY_CLIENT_ID;
    const clientSecret = process.env.VITE_SYNCPAY_CLIENT_SECRET;

    const requestOptions: RequestInit = {
      method: event.httpMethod,
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
    };

    if (event.httpMethod === "POST") {
      let body = JSON.parse(event.body || "{}");
      
      // Se for a rota de auth, injetamos as credenciais se não estiverem presentes
      if (path === "/partner/v1/auth-token") {
        body.client_id = body.client_id || clientId;
        body.client_secret = body.client_secret || clientSecret;
      }
      
      requestOptions.body = JSON.stringify(body);
    }

    // Se houver um token de autorização no request original, passamos adiante
    const authHeader = event.headers["authorization"];
    if (authHeader) {
      (requestOptions.headers as any)["Authorization"] = authHeader;
    }

    console.log(`[SyncPay Proxy] ${event.httpMethod} ${url}`);

    const response = await fetch(url, requestOptions);
    const responseData = await response.text();

    return {
      statusCode: response.status,
      headers,
      body: responseData,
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
