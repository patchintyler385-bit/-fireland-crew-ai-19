# FIRELAND CREW AI 19

A cross-platform Expo / React Native starter app for Android and iOS.

## Included
- Dark black / purple / red Fireland Crew styling
- Chat screen with the assistant name and Boss greeting
- Chat requests sent to a separate backend (so the AI API key is NOT stored in the phone app)
- Basic setup instructions

## Important
This is a starter project, not a published or signed app. To make the AI respond, you need an AI provider account/API key and must run the backend. API usage may cost money. You also need Apple and Google developer accounts and store review to publish publicly.

## 1. Run the backend
Install Node.js, then:

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and add your AI provider API key and model. The example uses an OpenAI-compatible Chat Completions endpoint. Then:

```bash
npm start
```

For local phone testing, set `EXPO_PUBLIC_API_URL` in the app environment to your computer's LAN address, for example `http://192.168.1.20:3001/chat` (not `localhost` on a physical phone).

## 2. Run the mobile app
In a second terminal:

```bash
npm install
npx expo start
```

Use Expo Go to test, or use EAS Build to create Android/iOS builds. Set `EXPO_PUBLIC_API_URL` to your deployed HTTPS backend URL before building.

## 3. Build installable packages
Expo Application Services (EAS) can build Android and iOS binaries. Store publishing requires developer accounts, signing, store listings, privacy disclosures, and review. See https://docs.expo.dev/build/introduction/.

## Security
Never put an AI API key in the mobile app. Keep it only in the backend `.env` file. Add authentication, rate limits, abuse protection, and privacy disclosures before public release.
