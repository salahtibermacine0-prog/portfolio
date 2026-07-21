class StoryRequest {
  const StoryRequest({
    required this.ageGroup,
    required this.category,
    required this.duration,
    required this.goal,
    this.childName,
  });

  final String ageGroup;
  final String category;
  final String duration;
  final String goal;
  final String? childName;

  Map<String, dynamic> toJson() {
    return {
      'age_group': ageGroup,
      'category': category,
      'duration': duration,
      'goal': goal,
      'child_name': childName?.trim().isEmpty == true ? null : childName?.trim(),
    };
  }
}
