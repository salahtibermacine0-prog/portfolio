from enum import Enum


class AgeGroup(str, Enum):
    age_3_5 = "3-5"
    age_6_8 = "6-8"
    age_9_12 = "9-12"


class StoryCategory(str, Enum):
    adventure = "adventure"
    animals = "animals"
    fantasy = "fantasy"
    forest = "forest"
    sea = "sea"
    space = "space"
    bedtime = "bedtime"
    educational = "educational"
    values = "values"
    princesses = "princesses"
    knights = "knights"
    islamic = "islamic"


class StoryDuration(str, Enum):
    minutes_5 = "5"
    minutes_10 = "10"
    minutes_15 = "15"


class StoryGoal(str, Enum):
    honesty = "honesty"
    courage = "courage"
    cooperation = "cooperation"
    respect = "respect"
    cleanliness = "cleanliness"
    patience = "patience"
    confidence = "confidence"
    love_of_learning = "love_of_learning"
    helping_others = "helping_others"
