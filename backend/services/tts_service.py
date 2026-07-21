import base64
import uuid
from dataclasses import dataclass
from pathlib import Path
from typing import Dict

from openai import OpenAI

from config import get_settings

_ASSETS_DIR = Path(__file__).resolve().parent.parent / "assets"
_DEMO_MP3_PATH = _ASSETS_DIR / "demo_silence.mp3"


def _load_demo_mp3() -> bytes:
    if _DEMO_MP3_PATH.exists():
        return _DEMO_MP3_PATH.read_bytes()
    return b""


@dataclass
class AudioAsset:
    audio_id: str
    mime_type: str
    data: bytes


class InMemoryAudioStore:
    def __init__(self) -> None:
        self._assets: Dict[str, AudioAsset] = {}

    def put(self, data: bytes, mime_type: str = "audio/mpeg") -> str:
        audio_id = uuid.uuid4().hex
        self._assets[audio_id] = AudioAsset(audio_id=audio_id, mime_type=mime_type, data=data)
        return audio_id

    def get(self, audio_id: str) -> AudioAsset | None:
        return self._assets.get(audio_id)


class TtsService:
    def __init__(self) -> None:
        settings = get_settings()
        self._settings = settings
        self._client = OpenAI(api_key=settings.openai_api_key) if settings.openai_configured else None
        self._model = settings.openai_tts_model
        self._voice = settings.openai_tts_voice
        self.store = InMemoryAudioStore()

    def synthesize_demo_audio(self) -> str:
        return self.store.put(_load_demo_mp3())

    def synthesize_story_audio(self, text: str) -> str:
        if self._settings.use_demo_mode:
            return self.synthesize_demo_audio()

        if self._client is None:
            raise ValueError("OpenAI API key is not configured. Set OPENAI_API_KEY in backend/.env")

        tts_response = self._client.audio.speech.create(
            model=self._model,
            voice=self._voice,
            input=text,
            instructions=(
                "Narrate in clear, natural English using a warm adult male storyteller voice. "
                "Be emotionally expressive: convey wonder, gentle excitement, tenderness, "
                "courage, and reassurance. Use calm bedtime pacing, meaningful pauses, and "
                "heartfelt delivery. Never sound robotic."
            ),
            response_format="mp3",
            speed=0.9,
        )

        audio_bytes = tts_response.read()
        if not audio_bytes:
            raise ValueError("TTS response returned empty audio.")

        return self.store.put(audio_bytes)

    @staticmethod
    def to_data_uri(audio_bytes: bytes, mime_type: str = "audio/mpeg") -> str:
        encoded = base64.b64encode(audio_bytes).decode("utf-8")
        return f"data:{mime_type};base64,{encoded}"
