const express = require('express');
const { routeData } = require('./router');

const app = express();
app.use(express.json());

const SECRET = process.env.SECRET_TOKEN;
if (!SECRET) throw new Error('SECRET_TOKEN is not set');

app.post('/webhook', async (req, res) => {
  // Step 1: Secret verify karo
  const token = req.headers['x-api-key'];
  if (token !== SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Step 2: Data receive karo
  const data = req.body;
  console.log('Data aaya:', JSON.stringify(data));

  // Step 3: Route karo
  await routeData(data);

  res.json({ status: 'received', timestamp: new Date() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server port ${PORT} pe chal raha hai`));
