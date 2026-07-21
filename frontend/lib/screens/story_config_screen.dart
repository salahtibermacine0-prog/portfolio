import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../core/story_options.dart';
import '../models/story_request.dart';
import '../providers/story_provider.dart';
import '../widgets/arabic_dropdown_field.dart';
import 'story_screen.dart';

class StoryConfigScreen extends ConsumerStatefulWidget {
  const StoryConfigScreen({super.key});

  @override
  ConsumerState<StoryConfigScreen> createState() => _StoryConfigScreenState();
}

class _StoryConfigScreenState extends ConsumerState<StoryConfigScreen> {
  String _ageGroup = ageOptions.first.value;
  String _category = categoryOptions.first.value;
  String _duration = durationOptions.first.value;
  String _goal = goalOptions.first.value;
  final TextEditingController _nameController = TextEditingController();

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final state = ref.watch(storyControllerProvider);
    final notifier = ref.read(storyControllerProvider.notifier);

    return Scaffold(
      appBar: AppBar(title: const Text('إعداد القصة')),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            children: [
              ArabicDropdownField(
                label: 'العمر',
                value: _ageGroup,
                items: ageOptions,
                onChanged: (value) => setState(() => _ageGroup = value ?? _ageGroup),
              ),
              const SizedBox(height: 12),
              ArabicDropdownField(
                label: 'نوع القصة',
                value: _category,
                items: categoryOptions,
                onChanged: (value) => setState(() => _category = value ?? _category),
              ),
              const SizedBox(height: 12),
              ArabicDropdownField(
                label: 'مدة القصة',
                value: _duration,
                items: durationOptions,
                onChanged: (value) => setState(() => _duration = value ?? _duration),
              ),
              const SizedBox(height: 12),
              ArabicDropdownField(
                label: 'هدف القصة',
                value: _goal,
                items: goalOptions,
                onChanged: (value) => setState(() => _goal = value ?? _goal),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _nameController,
                decoration: InputDecoration(
                  labelText: 'اسم الطفل (اختياري)',
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
              const SizedBox(height: 16),
              if (state.errorMessage != null)
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.errorContainer,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    'حدث خطأ: ${state.errorMessage}',
                    style: TextStyle(color: Theme.of(context).colorScheme.onErrorContainer),
                  ),
                ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: state.isLoading
                      ? null
                      : () async {
                          final request = StoryRequest(
                            ageGroup: _ageGroup,
                            category: _category,
                            duration: _duration,
                            goal: _goal,
                            childName: _nameController.text,
                          );
                          await notifier.generateStory(request);
                          if (!mounted) {
                            return;
                          }
                          final latestState = ref.read(storyControllerProvider);
                          if (latestState.isReady && latestState.story != null) {
                            Navigator.of(context).push(
                              MaterialPageRoute(builder: (_) => const StoryScreen()),
                            );
                          }
                        },
                  child: Padding(
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    child: state.isLoading
                        ? const SizedBox(
                            width: 22,
                            height: 22,
                            child: CircularProgressIndicator(strokeWidth: 2),
                          )
                        : const Text('أنشئ القصة'),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
