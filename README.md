## Sobre o Projeto

O **Mobile App** da aplicação **[NarutoDex](https://github.com/dominguesrenan/narutodexapp)** é responsável por fornecer uma interface móvel responsiva para todos os dispositivos.

- Acesse também o **[Backend API](https://github.com/dominguesrenan/narutodex-api)**
- Acesse também o **[Frontend Web](https://github.com/dominguesrenan/narutodex-web)**

## Tecnologias Utilizadas

### Mobile App (narutodex-app)
- **Framework**: React Native 0.81.4
- **Plataforma**: Expo
- **Linguagem**: TypeScript
- **Estilização**: StyleSheet nativo
- **Navegação**: React Navigation
- **Estado**: React Hooks
- **Notificações**: Expo Notifications

## Configuração do Ambiente com Docker

### Executar o Projeto

1. **Aplicar permissões (se necessário):**

```bash
sudo chmod -R 777 ~/narutodex_app
```

2. **Construir e iniciar os containers:**

```bash
docker-compose down -v && docker-compose build --no-cache && docker-compose up -d
```

3. **Acessar o container e testar:**

```bash
docker exec -it narutodex_app-terminal bash
npm install

# Instalar o eas-cli
npm install -g eas-cli
```

4. **Iniciar o projeto:**

```bash
# Dentro do container
npx expo start

# Fora do container
docker exec -it narutodex_app-terminal npx expo start
```

5. **Acessar a aplicação:**

- http://localhost:8081/

### Scripts Disponíveis

```bash
npx expo start # inicia desenvolvimento
npx expo run:android # abre no Android
npx expo run:ios # abre no iOS
npx expo run:web # abre no navegador
```

### Ferramentas de Desenvolvimento

O projeto utiliza as seguintes ferramentas para manter a qualidade do código:

#### Prettier - Formatação Automática de Código

Configurado para formatar automaticamente arquivos JavaScript, TypeScript, JSON, CSS e Markdown.

```bash
# Formatar todos os arquivos
docker exec -it narutodex_app-terminal npm run format

# Verificar formatação (sem alterar arquivos)
docker exec -it narutodex_app-terminal npm run format:check

# Formatação específica de diretórios
docker exec -it narutodex_app-terminal npx prettier --write "src/**/*.{js,jsx,ts,tsx,json,css,md}"
docker exec -it narutodex_app-terminal npx prettier --check "src/**/*.{js,jsx,ts,tsx,json,css,md}"
```

#### ESLint - Linting de Código

Configurado para identificar e corrigir problemas no código JavaScript/TypeScript.

```bash
# Verificar problemas de linting
docker exec -it narutodex_app-terminal npm run lint

# Corrigir problemas automaticamente
docker exec -it narutodex_app-terminal npm run lint:fix

# Verificação específica
docker exec -it narutodex_app-terminal npx eslint src/ --ext .js,.jsx,.ts,.tsx
```

### Scripts úteis

```bash
# Limpar cache
docker exec -it narutodex_app-terminal npm cache clean --force

# Testar conexão
docker exec -it narutodex_app-terminal node test-connection.js
```

## Configuração da conta Expo

1. Acessar o container e testar:

```bash
docker exec -it narutodex_app-terminal bash
```

2. Configurar a conta:

```bash
eas login
# E-mail
# Senha 
```

E seguir o passo a passo em [Deploy.md](Deploy.md)

3. Confirme se está tudo certo:

```bash
eas whoami
```

4. Verificar status dos builds

```bash
npx eas build:list
```

5. Baixar o build mais recente (APK / AAB):

**Para Android:**

```bash
npx eas build:download --platform android --latest
```

**Para iOS:**

```bash
npx eas build:download --platform ios --latest
```

6. Executar o app no emulador:

**Android Studio**

```bash
npx expo run:android
```

**iOS (no macOS com Xcode instalado)**

```bash
npx expo run:ios
```

7. **(Opcional)** Build remoto com EAS
Se quiser gerar um novo build direto no servidor da Expo (sem usar o emulador local):

```bash
npx eas build --platform android
```

ou para iOS:

```bash
npx eas build --platform ios
```

### Resumo dos comandos

| Ação                         | Comando                                              |
| ---------------------------- | ---------------------------------------------------- |
| Login no Expo                | `eas login`                                          |
| Verificar conta logada       | `eas whoami`                                         |
| Ver builds feitos            | `npx eas build:list`                                 |
| Baixar último build Android  | `npx eas build:download --platform android --latest` |
| Baixar último build iOS      | `npx eas build:download --platform ios --latest`     |
| Executar no emulador Android | `npx expo run:android`                               |
| Executar no emulador iOS     | `npx expo run:ios`                                   |
| Fazer novo build remoto      | `npx eas build --platform android`                   |

## Vincular o projeto local ao projeto do Expo

Passo a passo em: [Deploy.md](Deploy.md)

## Criar um projeto Expo

```bash
npx create-expo-app@latest --template blank-typescript narutodexapp
cd narutodexapp
npm start
```

**Observações**

* O **Expo Go** (app no celular) faz todo o papel de emulador — então **não precisa instalar Android Studio nem SDK**.
* As pastas do container são espelhadas com a máquina host (`.:/usr/src/app`), então tudo o que você criar lá fica salvo no seu computador.
* Você pode rodar VSCode localmente e editar o código.

## Docker

Em caso de erros com algum conteiner ou conflito:

### Remover todos os conteiners, images, volumes e networks:

```bash
docker stop $(docker ps -a -q)
docker rm $(docker ps -a -q)
docker rmi $(docker images -q)
docker volume rm $(docker volume ls -q)
docker network prune -f
clear
```

### Parar os processos das portas:

```bash
sudo lsof -ti :80 | xargs sudo kill
sudo lsof -ti :3306 | xargs sudo kill
```

---

## Desenvolvido por

[**Renan Domingues**](https://www.linkedin.com/in/renan-domingues-4808b2172/)  
Desenvolvedor Full Stack

[![GitHub](https://img.shields.io/badge/-renandomingues-181717?style=flat-square&logo=github&logoColor=white&link=https://github.com/dominguesrenan)](https://github.com/dominguesrenan) [![LinkedIn](https://img.shields.io/badge/-Renan%20Domingues-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/renan-domingues-4808b2172/)](https://www.linkedin.com/in/renan-domingues-4808b2172/)