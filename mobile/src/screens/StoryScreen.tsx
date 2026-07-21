import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Speech from 'expo-speech';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { CategoryAnimation } from '../components/CategoryAnimation';
import { randomStoryRequest } from '../constants/randomStory';
import { useStory } from '../context/StoryContext';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Story'>;

interface SpeechChunk {
  text: string;
  paragraphIndex: number;
  pitch: number;
  rate: number;
  pauseAfterMs: number;
}

function splitSentences(paragraph: string): string[] {
  return paragraph
    .split(/(?<=[.!?…])\s+/u)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

// Keep pitch low so narration always sounds like a man telling a bedtime story.
function emotionFor(sentence: string) {
  const lower = sentence.toLowerCase();

  if (/afraid|fear|trembl|sad|tear|lonely|worried|quietly/.test(lower)) {
    return { pitch: 0.68, rate: 0.68, pauseAfterMs: 560 };
  }
  if (/joy|happy|laugh|cheer|excite|wonderful|adventure|sparkled/.test(lower)) {
    return { pitch: 0.82, rate: 0.8, pauseAfterMs: 320 };
  }
  if (/warm|gentle|safe|soft|cozy|comfort|bedtime|whisper/.test(lower)) {
    return { pitch: 0.72, rate: 0.7, pauseAfterMs: 520 };
  }
  if (/courage|brave|hope|succeeded|proud|will not give up|stood tall/.test(lower)) {
    return { pitch: 0.78, rate: 0.76, pauseAfterMs: 360 };
  }
  if (sentence.includes('!') || sentence.includes('?')) {
    return { pitch: 0.8, rate: 0.78, pauseAfterMs: 320 };
  }
  return { pitch: 0.74, rate: 0.74, pauseAfterMs: 280 };
}

const MALE_MARKERS = [
  'male',
  'man',
  'masculine',
  'david',
  'daniel',
  'james',
  'george',
  'guy',
  'ryan',
  'brian',
  'matthew',
  'christopher',
  'mark',
  'arthur',
  'oliver',
  'thomas',
  'alex',
  'fred',
  'tom',
  'john',
  'nathan',
  'aaron',
  'adam',
  'eric',
  'richard',
  'ralph',
  'reed',
  'ravi',
  'bruce',
  'albert',
  'andrew',
  'gordon',
  'lee',
  'ed',
  'paul',
  'henry',
  'william',
  'tony',
  'nick',
  'noah',
  'i-enus_male',
  'en-us-x-iom',
  'en-us-x-iol',
  'en-gb-x-rjs',
  'en-gb-x-gbd',
  'en-gb-x-gbg',
];

const FEMALE_MARKERS = [
  'female',
  'woman',
  'feminine',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'ava',
  'allison',
  'susan',
  'zoe',
  'zira',
  'jenny',
  'aria',
  'emma',
  'joanna',
  'salli',
  'kimberly',
  'kendra',
  'nicole',
  'amy',
  'catherine',
  'serena',
  'fiona',
  'hazel',
];

function isExplicitlyFemale(voice: Speech.Voice): boolean {
  const descriptor = `${voice.name} ${voice.identifier}`.toLowerCase();
  return FEMALE_MARKERS.some((marker) => descriptor.includes(marker));
}

function isExplicitlyMale(voice: Speech.Voice): boolean {
  const descriptor = `${voice.name} ${voice.identifier}`.toLowerCase();
  return MALE_MARKERS.some((marker) => descriptor.includes(marker));
}

function scoreMaleEnglishVoice(voice: Speech.Voice): number {
  const language = voice.language.replace('_', '-').toLowerCase();
  let score = 0;

  if (isExplicitlyFemale(voice)) return -1000;
  if (isExplicitlyMale(voice)) score += 200;
  if (voice.quality === Speech.VoiceQuality.Enhanced) score += 20;
  if (/en-us/.test(language)) score += 15;
  else if (/en-(gb|au|ca|in)/.test(language)) score += 10;
  return score;
}

function pickMaleEnglishVoice(voices: Speech.Voice[]): Speech.Voice | undefined {
  const englishVoices = voices.filter((voice) =>
    voice.language.replace('_', '-').toLowerCase().startsWith('en'),
  );
  const maleOnly = englishVoices.filter((voice) => isExplicitlyMale(voice));
  const candidates = (maleOnly.length > 0 ? maleOnly : englishVoices.filter((v) => !isExplicitlyFemale(v)))
    .sort((a, b) => scoreMaleEnglishVoice(b) - scoreMaleEnglishVoice(a));
  return candidates[0];
}

function buildChunks(paragraphs: string[]): SpeechChunk[] {
  return paragraphs.flatMap((paragraph, paragraphIndex) => {
    const sentences = splitSentences(paragraph);
    return sentences.map((text, sentenceIndex) => {
      const emotion = emotionFor(text);
      return {
        text,
        paragraphIndex,
        pitch: emotion.pitch,
        rate: emotion.rate,
        pauseAfterMs:
          sentenceIndex === sentences.length - 1 ? 650 : emotion.pauseAfterMs,
      };
    });
  });
}

export function StoryScreen({ navigation }: Props) {
  const { story, generate, isLoading, error, reset } = useStory();
  const listRef = useRef<FlatList<string>>(null);
  const cancelledRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [voiceReady, setVoiceReady] = useState(false);
  const [voiceIdentifier, setVoiceIdentifier] = useState<string>();
  const [voiceLabel, setVoiceLabel] = useState('Male storyteller');
  const paragraphs = useMemo(() => story?.paragraphs ?? [], [story?.paragraphs]);

  useEffect(() => {
    if (story?.title) {
      navigation.setOptions({ title: story.title });
    }
  }, [navigation, story?.title]);

  useEffect(() => {
    let mounted = true;

    const chooseEnglishVoice = async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync();
        const preferred = pickMaleEnglishVoice(voices);
        if (!mounted) {
          return;
        }

        setVoiceIdentifier(preferred?.identifier);
        if (preferred) {
          const maleConfirmed = isExplicitlyMale(preferred);
          setVoiceLabel(
            maleConfirmed
              ? `Male narrator · ${preferred.name}`
              : `Deep male tone · ${preferred.name}`,
          );
        } else {
          setVoiceLabel('Deep male storyteller tone');
        }
      } finally {
        if (mounted) {
          setVoiceReady(true);
        }
      }
    };

    void chooseEnglishVoice();
    return () => {
      mounted = false;
    };
  }, []);

  const narrate = useCallback(() => {
    if (paragraphs.length === 0) {
      return;
    }

    cancelledRef.current = false;
    setFinished(false);
    setActiveIndex(0);
    const chunks = buildChunks(paragraphs);

    const speakChunk = (index: number) => {
      if (cancelledRef.current) {
        return;
      }
      if (index >= chunks.length) {
        setFinished(true);
        return;
      }

      const chunk = chunks[index];
      setActiveIndex(chunk.paragraphIndex);
      setTimeout(() => {
        listRef.current?.scrollToIndex({
          index: chunk.paragraphIndex,
          animated: true,
          viewPosition: 0.35,
        });
      }, 120);

      Speech.speak(chunk.text, {
        language: 'en-US',
        voice: voiceIdentifier,
        pitch: chunk.pitch,
        rate: chunk.rate,
        onDone: () => {
          if (!cancelledRef.current) {
            setTimeout(() => speakChunk(index + 1), chunk.pauseAfterMs);
          }
        },
        onError: () => {
          if (!cancelledRef.current) {
            setTimeout(() => speakChunk(index + 1), chunk.pauseAfterMs);
          }
        },
      });
    };

    void Speech.stop().then(() => setTimeout(() => speakChunk(0), 250));
  }, [paragraphs, voiceIdentifier]);

  useEffect(() => {
    if (!story || !voiceReady) {
      return;
    }
    narrate();
    return () => {
      cancelledRef.current = true;
      void Speech.stop();
    };
  }, [story, voiceReady, narrate]);

  const onNewStory = async () => {
    if (isLoading) {
      return;
    }
    cancelledRef.current = true;
    await Speech.stop();
    await generate(randomStoryRequest());
  };

  if (!story) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>No story is available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CategoryAnimation category={story.category} />

      <FlatList
        ref={listRef}
        data={paragraphs}
        keyExtractor={(_, index) => String(index)}
        contentContainerStyle={styles.listContent}
        onScrollToIndexFailed={(info) => {
          setTimeout(() => listRef.current?.scrollToIndex({ index: info.index }), 300);
        }}
        renderItem={({ item, index }) => (
          <View style={[styles.paragraphCard, index === activeIndex && styles.activeCard]}>
            <Text style={styles.paragraphText}>{item}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.status}>
          {finished ? 'The story is complete ✨' : 'Your storyteller is speaking with feeling...'}
        </Text>
        <Text style={styles.voiceLabel}>{voiceLabel}</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.actions}>
          <Pressable style={styles.secondaryButton} onPress={narrate}>
            <Text style={styles.secondaryText}>Replay</Text>
          </Pressable>
          <Pressable
            disabled={isLoading}
            style={[styles.primaryButton, isLoading && styles.disabled]}
            onPress={onNewStory}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryText}>New Story</Text>
            )}
          </Pressable>
        </View>

        <Pressable
          onPress={() => {
            cancelledRef.current = true;
            void Speech.stop();
            reset();
            navigation.popToTop();
          }}
        >
          <Text style={styles.homeText}>Back to Home</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCFAFF' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  message: { fontFamily: 'Cairo_500Medium', fontSize: 16 },
  listContent: { paddingHorizontal: 16, paddingBottom: 16, gap: 12 },
  paragraphCard: { backgroundColor: '#F3EDF7', borderRadius: 12, padding: 14 },
  activeCard: {
    backgroundColor: '#EADDFF',
    borderWidth: 1.2,
    borderColor: '#6750A4',
  },
  paragraphText: {
    fontFamily: 'Cairo_500Medium',
    fontSize: 17,
    lineHeight: 29,
    color: '#1F1F1F',
  },
  footer: {
    backgroundColor: '#fff',
    borderTopColor: '#EEE',
    borderTopWidth: 1,
    padding: 16,
    alignItems: 'center',
    gap: 10,
  },
  status: { color: '#6750A4', fontFamily: 'Cairo_500Medium' },
  voiceLabel: {
    color: '#666',
    fontFamily: 'Cairo_500Medium',
    fontSize: 12,
    textAlign: 'center',
  },
  error: { color: '#B3261E', fontFamily: 'Cairo_500Medium', textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 10, width: '100%' },
  primaryButton: {
    flex: 1,
    backgroundColor: '#6750A4',
    borderRadius: 16,
    paddingVertical: 13,
    alignItems: 'center',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#6750A4',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 13,
  },
  primaryText: { color: '#fff', fontFamily: 'Cairo_700Bold', fontSize: 16 },
  secondaryText: { color: '#6750A4', fontFamily: 'Cairo_700Bold', fontSize: 16 },
  disabled: { opacity: 0.7 },
  homeText: { color: '#6750A4', fontFamily: 'Cairo_600SemiBold', fontSize: 14 },
});
