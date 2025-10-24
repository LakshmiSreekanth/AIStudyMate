import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Simple in-memory storage
const users = [];
const chats = [];

// Auth routes
app.post('/api/auth/signup', (req, res) => {
  const { email, password, name } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'User already exists' });
  }
  
  const user = {
    id: Date.now().toString(),
    email,
    password, // In real app, hash this
    name,
    createdAt: new Date()
  };
  
  users.push(user);
  
  res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name },
    token: 'demo-token-' + user.id
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name },
    token: 'demo-token-' + user.id
  });
});

// Chat routes
app.post('/api/chat', async (req, res) => {
  const { message, country } = req.body;
  
  // AI responses based on country
  const responses = {
    usa: "For USA student visas (F-1), you'll need: acceptance from SEVP-approved school, proof of financial support, and valid passport. Processing takes 3-6 weeks.",
    uk: "UK Tier 4 student visa requires: CAS from licensed sponsor, financial evidence (£1,334/month for London), and English proficiency proof.",
    canada: "Canada study permit needs: acceptance letter, proof of funds (CAD$10,000+), and no criminal record. Processing: 8-12 weeks.",
    australia: "Australia student visa (subclass 500) requires: CoE from institution, genuine temporary entrant statement, and OSHC health insurance."
  };
  
  const response = responses[country] || "I can help with study abroad information for USA, UK, Canada, and Australia. Please select a country.";
  
  // Save chat
  const chat = {
    id: Date.now().toString(),
    userId: req.headers.authorization?.replace('demo-token-', ''),
    message,
    response,
    country,
    timestamp: new Date()
  };
  chats.push(chat);
  
  setTimeout(() => {
    res.json({
      success: true,
      response: response,
      messageId: chat.id
    });
  }, 1000);
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📱 AI Study Abroad Assistant Ready!`);
  console.log(`⭐ Open http://localhost:3000 in your browser`);
});
