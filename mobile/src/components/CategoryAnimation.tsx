import LottieView from 'lottie-react-native';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { categoryVisuals } from '../constants/storyOptions';
import { StoryCategory } from '../types/story';

interface CategoryAnimationProps {
  category: StoryCategory;
}

export function CategoryAnimation({ category }: CategoryAnimationProps) {
  const visual = categoryVisuals[category];
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.12, duration: 1200, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [scale]);

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/animations/story_magic.json')}
        autoPlay
        loop
        style={styles.lottie}
        colorFilters={[
          {
            keypath: 'circle',
            color: visual.color,
          },
        ]}
      />
      <Animated.Text style={[styles.emoji, { transform: [{ scale }] }]}>
        {visual.emoji}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: 180,
    height: 180,
    position: 'absolute',
  },
  emoji: {
    fontSize: 56,
  },
});
