class StoryResponse {
  const StoryResponse({
    required this.title,
    required this.story,
    required this.paragraphs,
    required this.audioUrl,
  });

  final String title;
  final String story;
  final List<String> paragraphs;
  final String audioUrl;

  factory StoryResponse.fromJson(Map<String, dynamic> json) {
    return StoryResponse(
      title: (json['title'] as String?) ?? '',
      story: (json['story'] as String?) ?? '',
      paragraphs: (json['paragraphs'] as List<dynamic>? ?? [])
          .map((item) => item.toString())
          .toList(),
      audioUrl: (json['audio_url'] as String?) ?? '',
    );
  }
}
