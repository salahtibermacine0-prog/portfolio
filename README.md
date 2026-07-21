# TIBERA Story

AI-powered children's storytelling app with a warm male English narrator.

Part of my portfolio: original stories generated on demand, narrated with emotion, and ready to run on Expo Go.

## Features

- One-tap story generation (new story every time)
- Fully English UI and story text
- Male storyteller voice with emotional pacing
- Expo (React Native) mobile app
- FastAPI backend for story generation
- Clean architecture, no database in V1

## Tech Stack

- **Mobile:** Expo / React Native, TypeScript
- **Backend:** Python, FastAPI
- **AI:** OpenAI (optional; demo mode works without quota)

## Folder Structure

```text
backend/     # FastAPI story + TTS API
mobile/      # Expo app (TIBERA Story)
frontend/    # Optional Flutter prototype
```

## Run Backend

```powershell
cd backend
pip install -r requirements.txt
copy .env.example .env
# add OPENAI_API_KEY if you have billing enabled
uvicorn app:app --host 0.0.0.0 --port 8010
```

## Run Mobile (Expo Go)

```powershell
cd mobile
npm install
npx expo start --lan
```

Open the QR / `exp://` link in Expo Go on the same Wi‑Fi.

Set API URL in `mobile/app.json` → `extra.apiBaseUrl` to your PC IP, e.g. `http://192.168.1.37:8010`.

## Environment

Copy `backend/.env.example` → `backend/.env`.  
**Never commit `.env`** (API keys).

## Author

Salah Tibermacine — [GitHub](https://github.com/salahtibermacine0-prog)
