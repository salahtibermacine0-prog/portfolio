import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { randomStoryRequest } from '../constants/randomStory';
import { useStory } from '../context/StoryContext';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { generate, isLoading, error } = useStory();
  const [statusText, setStatusText] = useState('');

  const startStory = async () => {
    if (isLoading) {
      return;
    }

    setStatusText('Creating a brand-new story...');
    const success = await generate(randomStoryRequest());
    setStatusText('');

    if (success) {
      navigation.navigate('Story');
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/tibera-logo.png')}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="TIBERA Story logo"
      />
      <Text style={styles.title}>TIBERA Story</Text>
      <Text style={styles.subtitle}>Original stories told by a warm, expressive voice</Text>
      <Pressable
        disabled={isLoading}
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={startStory}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Start Story</Text>
        )}
      </Pressable>
      {statusText ? <Text style={styles.statusText}>{statusText}</Text> : null}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFAFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 154,
    height: 154,
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Cairo_700Bold',
    fontSize: 32,
    color: '#1F1F1F',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Cairo_500Medium',
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    width: '100%',
    backgroundColor: '#6750A4',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.75,
  },
  buttonText: {
    fontFamily: 'Cairo_700Bold',
    color: '#fff',
    fontSize: 18,
  },
  statusText: {
    marginTop: 16,
    fontFamily: 'Cairo_500Medium',
    color: '#6750A4',
  },
  errorText: {
    marginTop: 16,
    fontFamily: 'Cairo_500Medium',
    textAlign: 'center',
    color: '#B3261E',
  },
});
