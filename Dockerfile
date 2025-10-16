# Usa uma imagem leve com Node LTS
FROM node:20-bullseye

# Instalar utilitários básicos
RUN apt-get update && apt-get install -y \
    git \
    curl \
    watchman \
    && rm -rf /var/lib/apt/lists/*

# Diretório de trabalho
WORKDIR /usr/src/app

# Instala expo-cli globalmente (para usar npx expo)
RUN npm install -g expo-cli

# Garante que o expo possa usar o cache do host (melhora performance)
ENV EXPO_CLI_LOCAL=true

# Expo roda na porta 19000, 19001 e 19002 (devtools)
EXPOSE 19000 19001 19002

# Comando padrão: abre um terminal
CMD ["/bin/bash"]
