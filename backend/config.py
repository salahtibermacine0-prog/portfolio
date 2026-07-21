from functools import lru_cache
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


PLACEHOLDER_API_KEYS = {
    "",
    "your_openai_api_key_here",
    "sk-your-key",
    "changeme",
}


class Settings(BaseSettings):
    openai_api_key: str = Field(..., alias="OPENAI_API_KEY")
    openai_story_model: str = Field(default="gpt-4.1-mini", alias="OPENAI_STORY_MODEL")
    openai_tts_model: str = Field(default="gpt-4o-mini-tts", alias="OPENAI_TTS_MODEL")
    openai_tts_voice: str = Field(default="onyx", alias="OPENAI_TTS_VOICE")
    demo_mode: bool = Field(default=False, alias="DEMO_MODE")
    api_host: str = Field(default="0.0.0.0", alias="API_HOST")
    api_port: int = Field(default=8000, alias="API_PORT")
    api_cors_origins_raw: str = Field(default="*", alias="API_CORS_ORIGINS")

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    @property
    def openai_configured(self) -> bool:
        key = self.openai_api_key.strip()
        return key not in PLACEHOLDER_API_KEYS and key.startswith("sk-")

    @property
    def use_demo_mode(self) -> bool:
        return self.demo_mode or not self.openai_configured

    @property
    def api_cors_origins(self) -> List[str]:
        if self.api_cors_origins_raw.strip() == "*":
            return ["*"]
        return [origin.strip() for origin in self.api_cors_origins_raw.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
