const axios = require('axios');

async function routeData(data) {
  // Rule: 'alert' type -> Platform A (Slack)
  if (data.type === 'alert') {
    await sendToSlack(data);
  }

  // Rule: 'record' type -> Platform B (Database)
  if (data.type === 'record') {
    await sendToDatabase(data);
  }

  // Dono ko ek saath bhejne ke liye:
  // await Promise.all([sendToSlack(data), sendToDatabase(data)]);
}

async function sendToSlack(data) {
  const slackUrl = process.env.SLACK_WEBHOOK_URL;
  if (!slackUrl) {
    console.log('SLACK_WEBHOOK_URL set nahi hai — skipping Slack');
    return;
  }
  await axios.post(slackUrl, {
    text: `AI SNC se naya data: ${JSON.stringify(data)}`
  });
  console.log('Slack pe bheja:', data);
}

async function sendToDatabase(data) {
  const dbUrl = process.env.DATABASE_API_URL;
  if (!dbUrl) {
    console.log('DATABASE_API_URL set nahi hai — skipping Database');
    return;
  }
  await axios.post(dbUrl, data, {
    headers: { 'Authorization': `Bearer ${process.env.DB_TOKEN}` }
  });
  console.log('Database pe bheja:', data);
}

module.exports = { routeData };
