from typing import List, Optional

from pydantic import BaseModel, Field, field_validator

from models.story_models import AgeGroup, StoryCategory, StoryDuration, StoryGoal


class GenerateStoryRequest(BaseModel):
    age_group: AgeGroup
    category: StoryCategory
    duration: StoryDuration
    goal: StoryGoal
    child_name: Optional[str] = Field(default=None, max_length=40)

    @field_validator("child_name")
    @classmethod
    def normalize_child_name(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        cleaned = value.strip()
        return cleaned if cleaned else None


class StoryContent(BaseModel):
    title: str
    paragraphs: List[str]
    full_story: str


class GenerateStoryResponse(BaseModel):
    title: str
    story: str
    paragraphs: List[str]
    audio_url: str
    category: StoryCategory
    demo: bool = False
