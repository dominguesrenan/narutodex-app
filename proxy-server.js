const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Configurar CORS para aceitar todas as origens durante desenvolvimento
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());

// Proxy para a API NarutoDex
app.get('/api/naruto/stats', async (req, res) => {
  try {
    const response = await axios.get('https://narutodex-api-prod.doimilgamer.workers.dev/api/naruto/stats', {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Erro no proxy:', error.message);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor proxy'
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor proxy rodando em http://localhost:${PORT}`);
  console.log(`📡 Fazendo proxy para: https://narutodex-api-prod.doimilgamer.workers.dev/api/naruto/stats`);
  console.log(`🔗 API disponível em: http://localhost:${PORT}/api/naruto/stats`);
});
