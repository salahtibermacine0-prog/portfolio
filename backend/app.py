from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import get_settings
from routes.story import router as story_router

settings = get_settings()

app = FastAPI(
    title="TIBERA Story Backend",
    version="1.0.0",
    description="FastAPI backend for generating original English children's stories.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.api_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(story_router)


@app.get("/health")
def health() -> dict[str, str | bool]:
    return {
        "status": "ok",
        "openai_configured": settings.openai_configured,
        "demo_mode": settings.use_demo_mode,
    }
