const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PASSWORD = 'johanna123';
let messages = [];

app.post('/send', (req, res) => {
  const { message, sender, password, ascii } = req.body;
  if (password !== PASSWORD) {
    return res.status(401).json({ error: 'Falsches Passwort' });
  }
  messages.push({ message, sender, ascii, timestamp: Date.now() });
  res.json({ success: true });
});

app.get('/fetch', (req, res) => {
  const toSend = [...messages];
  messages = [];
  res.json({ messages: toSend });
});

app.listen(3000, () => console.log('Server läuft'));
