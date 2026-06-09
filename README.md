# 🎙️ Discord Voice Bot - Stay Infinite

Bot Discord qui reste dans un salon vocal indéfiniment.

## Commandes
- `/joininfini` — Le bot rejoint ton salon vocal et y reste pour toujours
- `/leaveinfini` — Le bot quitte le salon vocal

---

## 🚀 Installation & Configuration

### 1. Créer le bot sur Discord Developer Portal
1. Va sur https://discord.com/developers/applications
2. Clique **New Application** → donne-lui un nom
3. Va dans **Bot** → clique **Add Bot**
4. Active ces **Privileged Gateway Intents** :
   - ✅ MESSAGE CONTENT INTENT
   - ✅ SERVER MEMBERS INTENT
5. Copie le **Token** du bot

### 2. Inviter le bot sur ton serveur
1. Dans **OAuth2 > URL Generator**, coche :
   - Scopes : `bot`
   - Permissions : `Connect`, `Speak`, `Send Messages`, `Read Message History`, `View Channels`
2. Ouvre le lien généré et invite le bot

### 3. Configurer le token
Crée un fichier `.env` à la racine :
```
DISCORD_TOKEN=colle_ton_token_ici
```

---

## ☁️ Hébergement sur bot-hosting.net

1. Crée un compte sur https://bot-hosting.net
2. Crée un nouveau plan (Node.js)
3. Upload tous les fichiers **sauf** `node_modules` et `.env`
4. Dans le panel, ajoute la variable d'environnement :
   - `DISCORD_TOKEN` = ton token
5. Dans le panel, la commande de démarrage est : `node index.js`
6. Lance le bot 🟢

---

## 📁 Structure des fichiers
```
discord-bot/
├── index.js        ← Code principal du bot
├── package.json    ← Dépendances
├── .env            ← Token (NE PAS partager !)
└── .env.example    ← Exemple de config
```
