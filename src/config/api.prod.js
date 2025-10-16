// Arquivo para configuração de produção (opcional)

import { API_CONFIG } from './api';

export const PRODUCTION_CONFIG = {
  ...API_CONFIG.production,
  timeout: 10000,
  retries: 3,
};

export default PRODUCTION_CONFIG;
