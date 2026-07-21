from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import Response
from openai import AuthenticationError, OpenAIError, RateLimitError

from schemas.story import GenerateStoryRequest, GenerateStoryResponse
from services.story_service import StoryService
from services.tts_service import TtsService

router = APIRouter(prefix="", tags=["story"])

_story_service: StoryService | None = None
_tts_service: TtsService | None = None


def _get_story_service() -> StoryService:
    global _story_service
    if _story_service is None:
        _story_service = StoryService()
    return _story_service


def _get_tts_service() -> TtsService:
    global _tts_service
    if _tts_service is None:
        _tts_service = TtsService()
    return _tts_service


@router.post("/generate-story", response_model=GenerateStoryResponse)
def generate_story(payload: GenerateStoryRequest, request: Request) -> GenerateStoryResponse:
    story_service = _get_story_service()
    tts_service = _get_tts_service()
    used_demo = False

    try:
        story = story_service.generate_story(payload)
        audio_id = tts_service.synthesize_story_audio(story.full_story)
    except ValueError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    except (AuthenticationError, RateLimitError, OpenAIError) as exc:
        # Fallback so the mobile app still works when OpenAI billing/quota is unavailable.
        story = story_service.generate_demo_story(payload)
        audio_id = tts_service.synthesize_demo_audio()
        used_demo = True
    except Exception as exc:  # pragma: no cover - safety fallback
        raise HTTPException(status_code=500, detail=f"Unexpected server error: {exc}") from exc

    base_url = str(request.base_url).rstrip("/")
    audio_url = f"{base_url}/audio/{audio_id}"

    return GenerateStoryResponse(
        title=story.title,
        story=story.full_story,
        paragraphs=story.paragraphs,
        audio_url=audio_url,
        category=payload.category,
        demo=used_demo,
    )


@router.get("/audio/{audio_id}")
def get_audio(audio_id: str) -> Response:
    tts_service = _get_tts_service()
    asset = tts_service.store.get(audio_id)
    if asset is None:
        raise HTTPException(status_code=404, detail="Audio not found.")
    return Response(content=asset.data, media_type=asset.mime_type)
