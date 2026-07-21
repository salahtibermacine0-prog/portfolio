# TIBERA Story – AI-Powered Children's Storytelling App

## Features
- One-tap story generation (new story every time)
- Fully English UI and story text
- Emotional male storyteller voice
- Expo (React Native) mobile app
- FastAPI backend for story generation
- Clean architecture (no database in V1)
- 
## Screenshots

![Home Screen](Home.jpeg)
![Story Screen 1](Story1.jpeg)
![Story Screen 2](Story2.jpeg)

## Tech Stack
- **Mobile**: Expo / React Native, TypeScript
- **Backend**: Python, FastAPI
- **AI**: OpenAI (optional — demo mode works without API key)

## Folder Structure
- `backend/` — FastAPI story + TTS API
- `mobile/` — Expo React Native app
- `frontend/` — Optional Flutter prototype

## How to Run

### Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
uvicorn app:app --host 0.0.0.0 --port 8010
