import { Platform } from 'react-native';

// Configuração da API baseada no ambiente
const API_CONFIG = {
  // Para desenvolvimento web (com proxy local)
  development: {
    baseURL:
      Platform.OS === 'web'
        ? 'http://localhost:3001'
        : 'https://narutodex-api-prod.doimilgamer.workers.dev',
  },
  // Para produção (APK/IPA)
  production: {
    baseURL: 'https://narutodex-api-prod.doimilgamer.workers.dev',
  },
};

// Detecta se está em produção baseado na presença de __DEV__
const isProduction = !__DEV__;

export const API_BASE_URL = isProduction
  ? API_CONFIG.production.baseURL
  : API_CONFIG.development.baseURL;

export const API_ENDPOINTS = {
  stats: `${API_BASE_URL}/api/naruto/stats`,
};

export default API_CONFIG;
