import dotenv from 'dotenv';
dotenv.config();

const clientId = process.env.VITE_SYNCPAY_CLIENT_ID;
const clientSecret = process.env.VITE_SYNCPAY_CLIENT_SECRET;

const targets = [
  'https://api.syncpay.net.br',
  'https://api.syncpay.com.br',
  'https://api.syncpay.io',
  'https://api.syncpay.net',
  'https://api.syncpay.net.br'
];

async function test() {
  for (const target of targets) {
    console.log(`Testing ${target}...`);
    try {
      const res = await fetch(`${target}/api/partner/v1/auth-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret
        })
      });
      const status = res.status;
      const text = await res.text();
      console.log(`Result: ${status}`);
      if (status === 200) {
        console.log(`✅ FOUND CORRECT URL: ${target}`);
        return;
      }
    } catch (e) {
      console.log(`Error: ${e.message}`);
    }
  }
}

test();
