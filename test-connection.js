const axios = require('axios');

async function testConnection() {
  console.log('🧪 Testando conexão com o proxy...');

  try {
    const response = await axios.get('http://localhost:3001/api/naruto/stats');
    console.log('✅ Proxy funcionando!');
    console.log('📊 Dados recebidos:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log('❌ Erro no proxy:', error.message);
  }

  console.log('\n🌐 Testando aplicação...');
  try {
    const appResponse = await axios.get('http://localhost:8081');
    console.log('✅ Aplicação rodando na porta 8081');
    console.log('📄 Status:', appResponse.status);
  } catch (error) {
    console.log('❌ Aplicação não responde:', error.message);
  }
}

testConnection();
