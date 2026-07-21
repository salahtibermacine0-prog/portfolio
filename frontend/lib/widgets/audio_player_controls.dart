import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';

class AudioPlayerControls extends StatelessWidget {
  const AudioPlayerControls({
    super.key,
    required this.player,
    required this.onPlay,
    required this.onPause,
    required this.onRestart,
  });

  final AudioPlayer player;
  final VoidCallback onPlay;
  final VoidCallback onPause;
  final VoidCallback onRestart;

  @override
  Widget build(BuildContext context) {
    return StreamBuilder<PlayerState>(
      stream: player.playerStateStream,
      builder: (context, snapshot) {
        final isPlaying = snapshot.data?.playing ?? false;
        return Column(
          children: [
            StreamBuilder<Duration?>(
              stream: player.durationStream,
              builder: (context, durationSnapshot) {
                final total = durationSnapshot.data ?? Duration.zero;
                return StreamBuilder<Duration>(
                  stream: player.positionStream,
                  builder: (context, positionSnapshot) {
                    final position = positionSnapshot.data ?? Duration.zero;
                    final maxMs = total.inMilliseconds > 0 ? total.inMilliseconds.toDouble() : 1.0;
                    final currentMs = position.inMilliseconds.clamp(0, maxMs.toInt()).toDouble();

                    return Column(
                      children: [
                        Slider(
                          value: currentMs,
                          max: maxMs,
                          onChanged: (value) => player.seek(Duration(milliseconds: value.toInt())),
                        ),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(_format(position)),
                            Text('-${_format((total - position).isNegative ? Duration.zero : total - position)}'),
                          ],
                        ),
                      ],
                    );
                  },
                );
              },
            ),
            const SizedBox(height: 8),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                IconButton(
                  tooltip: 'إعادة',
                  icon: const Icon(Icons.replay_10_rounded),
                  onPressed: onRestart,
                ),
                const SizedBox(width: 12),
                ElevatedButton.icon(
                  onPressed: isPlaying ? onPause : onPlay,
                  icon: Icon(isPlaying ? Icons.pause : Icons.play_arrow),
                  label: Text(isPlaying ? 'إيقاف' : 'استمع'),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                const Icon(Icons.speed),
                const SizedBox(width: 8),
                Expanded(
                  child: StreamBuilder<double>(
                    stream: player.speedStream,
                    builder: (context, snapshot) {
                      final speed = snapshot.data ?? 1.0;
                      return Slider(
                        value: speed,
                        min: 0.75,
                        max: 1.25,
                        divisions: 5,
                        label: '${speed.toStringAsFixed(2)}x',
                        onChanged: player.setSpeed,
                      );
                    },
                  ),
                ),
              ],
            ),
            Row(
              children: [
                const Icon(Icons.volume_up),
                const SizedBox(width: 8),
                Expanded(
                  child: StreamBuilder<double>(
                    stream: player.volumeStream,
                    builder: (context, snapshot) {
                      final volume = snapshot.data ?? 1.0;
                      return Slider(
                        value: volume,
                        min: 0.0,
                        max: 1.0,
                        divisions: 10,
                        onChanged: player.setVolume,
                      );
                    },
                  ),
                ),
              ],
            ),
          ],
        );
      },
    );
  }

  String _format(Duration duration) {
    final twoDigits = (int n) => n.toString().padLeft(2, '0');
    final minutes = twoDigits(duration.inMinutes.remainder(60));
    final seconds = twoDigits(duration.inSeconds.remainder(60));
    return '$minutes:$seconds';
  }
}
