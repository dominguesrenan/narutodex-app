### Confirme que está logado

```bash
eas whoami
```

Se aparecer algo como:
*Logged in as* **username**

Então está tudo certo
Se não, rode:

```bash
eas login
```

e faça login novamente.

### Criar projeto no Expo.dev

1. Acesse: https://expo.dev/

2. Clique em "New Project"

3. Definir o nome **narutodexapp**

```bash
eas init --id projectid_expo
```

4. Vincular id em `app.json`

```json
"extra": {
  "eas": {
    "projectId": "projectid_expo"
  }
}
```

### Vincular o projeto local ao projeto do Expo

Dentro da pasta do seu app (ex: `/usr/src/app`), rode:

```bash
eas init
```

O EAS vai perguntar:

```
✔ What would you like to do? › Link this project
✔ What is the full name of your project? › username/narutodexapp
```

Selecione **“Link this project”** e digite exatamente o nome do projeto:

```
username/narutodexapp
```

Isso vai criar (ou atualizar) um arquivo `.eas.json` e um campo `expo.projectId` no seu `app.json` ou `app.config.js`.

### Verifique o `app.json` (ou `app.config.js`)

Abra o arquivo e veja se há algo como:

```json
{
  "expo": {
    "name": "narutodexapp",
    "slug": "narutodexapp",
    "owner": "username",
    "projectId": "projectid_expo"
  }
}
```

Se o campo `"owner"` e `"projectId"` estiverem lá, está tudo certo

### Faça o build (gera o app para Android/iOS)

Para Android:

```bash
eas build --platform android
```

Para iOS:

```bash
eas build --platform ios
```

> 💡 Dica: Se for seu **primeiro build**, ele vai pedir para você escolher o tipo de build (`apk`, `aab`, etc.) e criar as credenciais.
> Você pode escolher “Let EAS manage it for me” para que o Expo cuide disso automaticamente.

### Acompanhar e baixar o build

Depois de iniciar o build, você verá uma URL parecida com:

```
https://expo.dev/accounts/username/projects/narutodexapp/builds/projectid_expo
```

Você pode acompanhar no navegador ou listar builds com:

```bash
eas build:list
```

E baixar o arquivo `.apk` (Android):

```bash
eas build:download --platform android --latest
```

## Git 

1. Configurar globalmente:

```bash
git config --global user.email "email"
git config --global user.name "nome"
```

2. Corrigir a configuração “safe.directory”

```bash
git config --global --add safe.directory /usr/src/app
```

3. Garantir permissões corretas dentro do contêiner

```bash
docker exec -it narutodex_app-terminal chown -R $(whoami) /usr/src/app
docker exec -it narutodex_app-terminal chmod -R 777 /usr/src/app
```

### Gerar o apk

```bash
eas build --platform android

# What would you like to do? › - Use arrow-keys. Return to submit.
# ❯   Update eas.json to use the default "remote" version source (recommended)
```

### Resumo rápido dos comandos principais:

```bash
# Confirme que está logado
eas whoami

# Vincular o projeto local ao projeto do Expo
eas init

# Faça o build (gera o app para Android/iOS)
eas build --platform android

# Acompanhar e baixar o build
eas build:list

# Baixar o build mais recente
eas build:download --platform android --latest
```
