import dotenv from 'dotenv';
dotenv.config();

const clientId = process.env.VITE_SYNCPAY_CLIENT_ID;
const clientSecret = process.env.VITE_SYNCPAY_CLIENT_SECRET;

const targets = [
  'https://api.syncpayments.com.br'
];

async function test() {
  for (const target of targets) {
    const paths = [
      '/api/partner/v1/auth-token',
      '/partner/v1/auth-token'
    ];
    
    for (const path of paths) {
      console.log(`Testing ${target}${path}...`);
      try {
        const res = await fetch(`${target}${path}`, {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Origin": ""
          },
          body: JSON.stringify({
            client_id: clientId,
            client_secret: clientSecret
          })
        });
        const status = res.status;
        const text = await res.text();
        console.log(`Result: ${status}`);
        console.log(`Body: ${text.substring(0, 100)}`);
        if (status === 200) {
          console.log(`✅ SUCCESS! Path: ${path}`);
        }
      } catch (e) {
        console.log(`Error: ${e.message}`);
      }
    }
  }
}

test();
