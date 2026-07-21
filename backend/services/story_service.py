import json
import random
from typing import Dict

from openai import OpenAI

from config import get_settings
from schemas.story import GenerateStoryRequest, StoryContent


AGE_LABELS: Dict[str, str] = {
    "3-5": "3-5 years (very simple, short sentences)",
    "6-8": "6-8 years (simple and expressive)",
    "9-12": "9-12 years (richer vocabulary but child-friendly)",
}

CATEGORY_LABELS: Dict[str, str] = {
    "adventure": "Adventure",
    "animals": "Animals",
    "fantasy": "Fantasy",
    "forest": "Forest",
    "sea": "Sea",
    "space": "Space",
    "bedtime": "Bedtime",
    "educational": "Educational",
    "values": "Values and ethics",
    "princesses": "Princesses",
    "knights": "Knights",
    "islamic": "Islamic",
}

GOAL_LABELS: Dict[str, str] = {
    "honesty": "Honesty",
    "courage": "Courage",
    "cooperation": "Cooperation",
    "respect": "Respect",
    "cleanliness": "Cleanliness",
    "patience": "Patience",
    "confidence": "Self-confidence",
    "love_of_learning": "Love of learning",
    "helping_others": "Helping others",
}


class StoryService:
    def __init__(self) -> None:
        settings = get_settings()
        self._settings = settings
        self._client = OpenAI(api_key=settings.openai_api_key) if settings.openai_configured else None
        self._model = settings.openai_story_model

    def generate_demo_story(self, request: GenerateStoryRequest) -> StoryContent:
        hero = (
            request.child_name.strip()
            if request.child_name
            else random.choice(
                ["Mia", "Noah", "Lily", "Adam", "Emma", "Leo", "Sofia", "Sam", "Ella", "Max"]
            )
        )
        goal_ar = {
            "honesty": "honesty",
            "courage": "courage",
            "cooperation": "teamwork",
            "respect": "respect",
            "cleanliness": "cleanliness",
            "patience": "patience",
            "confidence": "self-confidence",
            "love_of_learning": "the joy of learning",
            "helping_others": "helping others",
        }.get(request.goal.value, "kindness")

        worlds = {
            "adventure": ["Rainbow Valley", "Treasure Island", "Wonderland"],
            "animals": ["Animal Village", "Friendship Forest", "Happy Farm"],
            "fantasy": ["Cloud City", "Dreamland", "the Gentle Magic Kingdom"],
            "forest": ["Emerald Forest", "Whispering Woods", "the Tall Tree Grove"],
            "sea": ["Pearl Beach", "the Ocean Kingdom", "Shell Bay"],
            "space": ["Star Station", "the Laughing Planet", "the Galaxy of Lights"],
            "bedtime": ["Moon Garden", "the Land of Quiet Dreams", "Sleepy Cloud"],
            "educational": ["Wonder Library", "Curiosity School", "Discovery Museum"],
            "values": ["Kindness Village", "Friendly Lane", "Heart Square"],
            "princesses": ["Rose Palace", "Jasmine Kingdom", "Castle of Light"],
            "knights": ["Peace Castle", "Fort Courage", "Shield City"],
            "islamic": ["Dawn Garden", "the Garden of Light", "the Peaceful Oasis"],
        }
        companions = {
            "adventure": ["a clever fox", "a young eagle", "an adventurous duck"],
            "animals": ["a gentle rabbit", "a playful cat", "a brave chick"],
            "fantasy": ["a friendly little dragon", "a kind fairy", "a magical butterfly"],
            "forest": ["a cheerful squirrel", "a wise owl", "a graceful deer"],
            "sea": ["a sea turtle", "a smiling dolphin", "a bright starfish"],
            "space": ["a friendly robot", "a tiny star", "a funny alien"],
            "bedtime": ["a white rabbit", "a sleepy teddy bear", "a smiling moon"],
            "educational": ["a wise owl", "a magic pencil", "a talking book"],
            "values": ["a colorful bird", "a kind grandfather", "a thoughtful neighbor"],
            "princesses": ["a beautiful butterfly", "a gentle helper", "a singing bird"],
            "knights": ["a friendly horse", "a young knight", "a loyal falcon"],
            "islamic": ["a white dove", "a clever hoopoe", "a gentle cat"],
        }
        treasures = {
            "adventure": ["a golden compass", "an ancient map", "a mysterious key"],
            "animals": ["a blue feather", "a tiny bell", "a colorful collar"],
            "fantasy": ["a glowing key", "a magic wand", "a wishing stone"],
            "forest": ["a magic seed", "a golden leaf", "a glowing fruit"],
            "sea": ["a singing shell", "a blue pearl", "a coral horn"],
            "space": ["a planet map", "a star in a box", "a moonstone"],
            "bedtime": ["a soft star", "a dream pillow", "a quiet lantern"],
            "educational": ["a glowing book", "wonder glasses", "an idea pencil"],
            "values": ["a tiny bell", "a heart of light", "the key to every heart"],
            "princesses": ["a crown of light", "a shining ring", "a magic mirror"],
            "knights": ["a bright shield", "a wooden sword", "a flag of courage"],
            "islamic": ["a beautiful lantern", "a lamp of light", "shining prayer beads"],
        }
        cat = request.category.value
        world = random.choice(worlds.get(cat, ["Dream Garden"]))
        companion = random.choice(companions.get(cat, ["a gentle bird"]))
        treasure = random.choice(treasures.get(cat, ["a tiny star"]))

        # Multiple distinct plot skeletons so each story feels genuinely different.
        templates = [
            self._template_treasure,
            self._template_lost_friend,
            self._template_festival,
            self._template_night_journey,
        ]
        builder = random.choice(templates)
        title, paragraphs = builder(hero, world, companion, treasure, goal_ar)
        return StoryContent(title=title, paragraphs=paragraphs, full_story="\n\n".join(paragraphs))

    @staticmethod
    def _template_treasure(hero, world, companion, treasure, goal_ar):
        paragraphs = [
            f"One bright morning, {hero} opened their eyes and found {treasure} glowing beside the window! Their heart fluttered with excitement. A new adventure was calling.",
            f"The moment {hero} touched it, they were whisked away to {world}. There, {companion} smiled warmly and said, “Welcome, {hero}! Will you help me find the hidden treasure?”",
            f"They hurried along happily until a giant stone blocked the path. {hero} felt a little afraid… but took a slow breath and whispered, “I will not give up.”",
            f"With patience, {hero} and {companion} pushed together. Behind the stone, the treasure sparkled beside a message: “The greatest treasure is {goal_ar}.”",
            f"They laughed with pure joy! {companion} hugged {hero} and said, “We succeeded because you chose {goal_ar}.” Everyone in {world} cheered.",
            f"{hero} returned home with a warm, proud heart. Snuggled safely in bed, they closed their eyes and dreamed of tomorrow’s adventure.",
        ]
        return f"{hero} and the Treasure of {world}", paragraphs

    @staticmethod
    def _template_lost_friend(hero, world, companion, treasure, goal_ar):
        paragraphs = [
            f"{hero} was playing in {world} when a tiny cry drifted through the trees… Their happy heart suddenly filled with concern. Someone needed help!",
            f"{hero} followed the sound and found {companion}, lost and trembling. “I cannot find my way home,” the little friend said sadly.",
            f"{hero} held out a gentle hand. “You are not alone. I will stay with you.” Then {hero} lifted {treasure}, which lit the dark path ahead.",
            f"The journey was not easy, but {hero} stayed patient and kind. Whenever {companion} grew tired, {hero} offered hope and a comforting smile.",
            f"At last, they reached home! The family rushed forward with joyful tears and thanked {hero} for showing the true meaning of {goal_ar}.",
            f"{hero} walked home beneath the stars, feeling a beautiful warmth inside. That night, they fell asleep smiling and proud.",
        ]
        return f"{hero} and the Lost Friend", paragraphs

    @staticmethod
    def _template_festival(hero, world, companion, treasure, goal_ar):
        paragraphs = [
            f"Today, all of {world} glittered with decorations for a wonderful festival! {hero} skipped toward the music, bursting with excitement.",
            f"Suddenly, {treasure}, the light of the whole celebration, fell and broke. Everyone gasped. “The festival is ruined,” said {companion}, fighting back tears.",
            f"{hero} thought carefully, then stood tall. “Do not lose hope. If we work together, we can fix it!” Friends gathered from every corner.",
            f"Side by side, they collected every piece and rebuilt {treasure} with patience, care, and encouraging words.",
            f"Suddenly… it shone brighter than ever! Everyone cheered, and {companion} cried happily, “Our {goal_ar} made this possible!”",
            f"They danced beneath the lights until bedtime. {hero} returned home tired but deeply happy, remembering the most wonderful day.",
        ]
        return f"The Great Festival of {world}", paragraphs

    @staticmethod
    def _template_night_journey(hero, world, companion, treasure, goal_ar):
        paragraphs = [
            f"Just before bedtime, {hero} looked through the window and saw {treasure} twinkling in the sky. It seemed to whisper, “Come fly with me.”",
            f"{hero} floated gently above quiet {world}, surrounded by smiling stars. On a silver cloud sat {companion}, looking lonely and sad.",
            f"“What is wrong?” asked {hero} softly. “I dream of touching the highest star, but I am afraid,” replied the friend. “Then we will go together,” said {hero}.",
            f"They climbed slowly and patiently. Whenever fear returned, {hero} whispered, “Take a deep breath. You are safe, and we are almost there.”",
            f"Together they touched the highest star. It felt warm and soft! With happy tears, {companion} thanked {hero} for teaching the power of {goal_ar}.",
            f"They drifted home beneath the moon. Safe in a cozy bed, {hero} smiled and dreamed of another gentle journey.",
        ]
        return f"{hero}'s Journey Above the Stars", paragraphs

    def _generate_demo_story(self, request: GenerateStoryRequest) -> StoryContent:
        return self.generate_demo_story(request)

    def _build_prompt(self, request: GenerateStoryRequest) -> str:
        child_rule = (
            f"The child's name is '{request.child_name}'. Make the child the main hero."
            if request.child_name
            else "No child name provided. Create an original hero suitable for children."
        )
        islamic_rule = (
            "Islamic references are allowed because category is Islamic."
            if request.category.value == "islamic"
            else "Do not include religious teachings."
        )
        target_minutes = int(request.duration.value)

        return f"""
You are an award-winning English children's storyteller.
Generate a completely original story in natural, polished English.

Voice and emotion (very important):
- Focus heavily on FEELINGS and EMOTIONS in every paragraph.
- Show joy, gentle fear turning into courage, tenderness, excitement, and reassurance.
- Use expressive, heartfelt language a loving storyteller would say to a child.
- Use exclamation marks and question marks to give the narrator emotional rhythm.
- Keep it gentle, comforting, and full of warmth.

Safety and originality rules:
- Never copy existing books, fairy tales, plots, or famous characters.
- Never include horror, violence, politics, or inappropriate content.
- Always use positive emotions and a happy ending.
- Keep the educational goal integrated naturally, not as a lecture.
- Use age-appropriate vocabulary for: {AGE_LABELS[request.age_group.value]}.
- Category theme: {CATEGORY_LABELS[request.category.value]}.
- Educational goal: {GOAL_LABELS[request.goal.value]}.
- Estimated spoken length: around {target_minutes} minutes.
- Include scene descriptions and child-friendly English dialogue.
- Output in English only.
- {islamic_rule}
- {child_rule}

Return strict JSON with this schema only:
{{
  "title": "string",
  "paragraphs": ["string", "string", "..."]
}}
""".strip()

    def generate_story(self, request: GenerateStoryRequest) -> StoryContent:
        if self._settings.use_demo_mode:
            return self._generate_demo_story(request)

        if self._client is None:
            raise ValueError("OpenAI API key is not configured. Set OPENAI_API_KEY in backend/.env")

        prompt = self._build_prompt(request)

        response = self._client.responses.create(
            model=self._model,
            input=prompt,
            temperature=0.9,
            text={
                "format": {
                    "type": "json_schema",
                    "name": "english_children_story",
                    "strict": True,
                    "schema": {
                        "type": "object",
                        "properties": {
                            "title": {"type": "string"},
                            "paragraphs": {
                                "type": "array",
                                "items": {"type": "string"},
                                "minItems": 3,
                            },
                        },
                        "required": ["title", "paragraphs"],
                        "additionalProperties": False,
                    },
                }
            },
        )
        raw_text = (response.output_text or "").strip()
        if raw_text.startswith("```"):
            raw_text = raw_text.strip("`")
            raw_text = raw_text.replace("json", "", 1).strip()

        if not raw_text:
            raise ValueError("Story generation returned empty content.")

        try:
            payload = json.loads(raw_text)
            title = str(payload["title"]).strip()
            paragraphs = [str(p).strip() for p in payload["paragraphs"] if str(p).strip()]
        except (KeyError, ValueError, TypeError, json.JSONDecodeError) as exc:
            raise ValueError("Failed to parse generated story as JSON.") from exc

        if not title or not paragraphs:
            raise ValueError("Generated story is missing title or paragraphs.")

        full_story = "\n\n".join(paragraphs)
        return StoryContent(title=title, paragraphs=paragraphs, full_story=full_story)
