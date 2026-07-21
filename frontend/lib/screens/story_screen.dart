import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lottie/lottie.dart';

import '../providers/story_provider.dart';
import '../widgets/audio_player_controls.dart';

class StoryScreen extends ConsumerWidget {
  const StoryScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(storyControllerProvider);
    final controller = ref.read(storyControllerProvider.notifier);
    final player = controller.player;
    final story = state.story;

    if (story == null) {
      return const Scaffold(body: Center(child: Text('لا توجد قصة لعرضها.')));
    }

    return Scaffold(
      appBar: AppBar(title: Text(story.title)),
      body: SafeArea(
        child: Column(
          children: [
            SizedBox(
              height: 180,
              child: Center(
                child: Lottie.asset(
                  'assets/animations/story_magic.json',
                  fit: BoxFit.contain,
                  errorBuilder: (_, __, ___) => const Icon(Icons.nightlight_round, size: 72),
                ),
              ),
            ),
            Expanded(
              child: StreamBuilder<Duration>(
                stream: player.positionStream,
                builder: (context, positionSnapshot) {
                  final position = positionSnapshot.data ?? Duration.zero;
                  final total = player.duration ?? Duration.zero;
                  final paragraphCount = story.paragraphs.length;
                  final progress = total.inMilliseconds <= 0
                      ? 0.0
                      : (position.inMilliseconds / total.inMilliseconds).clamp(0.0, 1.0);
                  final activeIndex = paragraphCount <= 1
                      ? 0
                      : (progress * (paragraphCount - 1)).round().clamp(0, paragraphCount - 1);

                  return ListView.separated(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    itemCount: paragraphCount,
                    separatorBuilder: (_, __) => const SizedBox(height: 12),
                    itemBuilder: (context, index) {
                      final isActive = index == activeIndex;
                      return AnimatedContainer(
                        duration: const Duration(milliseconds: 300),
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: isActive
                              ? Theme.of(context).colorScheme.primaryContainer
                              : Theme.of(context).colorScheme.surfaceContainerHighest,
                          borderRadius: BorderRadius.circular(12),
                          border: isActive
                              ? Border.all(color: Theme.of(context).colorScheme.primary, width: 1.2)
                              : null,
                        ),
                        child: Text(
                          story.paragraphs[index],
                          style: Theme.of(context).textTheme.bodyLarge?.copyWith(height: 1.9),
                        ),
                      );
                    },
                  );
                },
              ),
            ),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Theme.of(context).colorScheme.surface,
                boxShadow: const [BoxShadow(color: Colors.black12, blurRadius: 8)],
              ),
              child: Column(
                children: [
                  AudioPlayerControls(
                    player: player,
                    onPlay: controller.play,
                    onPause: controller.pause,
                    onRestart: controller.restart,
                  ),
                  const SizedBox(height: 8),
                  _RatingSection(
                    rating: state.rating,
                    onRate: controller.setRating,
                    onNewStory: () {
                      controller.reset();
                      Navigator.of(context).popUntil((route) => route.isFirst);
                    },
                    onReplay: controller.play,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _RatingSection extends StatelessWidget {
  const _RatingSection({
    required this.rating,
    required this.onRate,
    required this.onNewStory,
    required this.onReplay,
  });

  final int rating;
  final ValueChanged<int> onRate;
  final VoidCallback onNewStory;
  final VoidCallback onReplay;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const Text('⭐ تقييم القصة'),
        const SizedBox(height: 6),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: List.generate(5, (index) {
            final active = index < rating;
            return IconButton(
              onPressed: () => onRate(index + 1),
              icon: Icon(active ? Icons.star : Icons.star_border, color: Colors.amber),
            );
          }),
        ),
        Wrap(
          spacing: 8,
          children: [
            OutlinedButton(onPressed: onReplay, child: const Text('إعادة الاستماع')),
            FilledButton(onPressed: onNewStory, child: const Text('قصة جديدة')),
          ],
        ),
      ],
    );
  }
}
