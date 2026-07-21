import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:just_audio/just_audio.dart';

import '../models/story_request.dart';
import '../models/story_response.dart';
import '../services/story_api_service.dart';

final storyApiServiceProvider = Provider<StoryApiService>((ref) {
  return StoryApiService();
});

final audioPlayerProvider = Provider<AudioPlayer>((ref) {
  final player = AudioPlayer();
  ref.onDispose(player.dispose);
  return player;
});

final storyControllerProvider =
    StateNotifierProvider<StoryController, StoryState>((ref) {
  return StoryController(
    apiService: ref.watch(storyApiServiceProvider),
    audioPlayer: ref.watch(audioPlayerProvider),
  );
});

class StoryController extends StateNotifier<StoryState> {
  StoryController({required StoryApiService apiService, required AudioPlayer audioPlayer})
      : _apiService = apiService,
        _audioPlayer = audioPlayer,
        super(const StoryState.initial());

  final StoryApiService _apiService;
  final AudioPlayer _audioPlayer;

  AudioPlayer get player => _audioPlayer;

  Future<void> generateStory(StoryRequest request) async {
    state = state.copyWith(isLoading: true, errorMessage: null, rating: 0);
    try {
      final story = await _apiService.generateStory(request);
      await _audioPlayer.setUrl(story.audioUrl);
      state = state.copyWith(isLoading: false, story: story, isReady: true);
    } catch (error) {
      state = state.copyWith(isLoading: false, errorMessage: error.toString(), isReady: false);
    }
  }

  Future<void> play() => _audioPlayer.play();
  Future<void> pause() => _audioPlayer.pause();
  Future<void> restart() async => _audioPlayer.seek(Duration.zero);

  void setRating(int rating) {
    state = state.copyWith(rating: rating);
  }

  void reset() {
    _audioPlayer.stop();
    state = const StoryState.initial();
  }
}

class StoryState {
  const StoryState({
    required this.isLoading,
    required this.isReady,
    required this.story,
    required this.errorMessage,
    required this.rating,
  });

  const StoryState.initial()
      : isLoading = false,
        isReady = false,
        story = null,
        errorMessage = null,
        rating = 0;

  final bool isLoading;
  final bool isReady;
  final StoryResponse? story;
  final String? errorMessage;
  final int rating;

  StoryState copyWith({
    bool? isLoading,
    bool? isReady,
    StoryResponse? story,
    String? errorMessage,
    int? rating,
  }) {
    return StoryState(
      isLoading: isLoading ?? this.isLoading,
      isReady: isReady ?? this.isReady,
      story: story ?? this.story,
      errorMessage: errorMessage,
      rating: rating ?? this.rating,
    );
  }
}
