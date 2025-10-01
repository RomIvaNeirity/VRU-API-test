// server.js
import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/rada', async (req, res) => {
  try {
    const r = await fetch('https://data.rada.gov.ua/laws/show/nreg.json');
    const data = await r.json();
    res.json(data);
  } catch (err) {
    console.error('Помилка на сервері:', err);
    res.status(500).json({ error: 'Не вдалося отримати дані' });
  }
});

app.listen(3000, () => console.log('Проксі працює на http://localhost:3000'));
