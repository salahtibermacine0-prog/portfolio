import 'package:flutter/material.dart';

import '../core/story_options.dart';

class ArabicDropdownField extends StatelessWidget {
  const ArabicDropdownField({
    super.key,
    required this.label,
    required this.value,
    required this.items,
    required this.onChanged,
  });

  final String label;
  final String value;
  final List<OptionItem> items;
  final ValueChanged<String?> onChanged;

  @override
  Widget build(BuildContext context) {
    return DropdownButtonFormField<String>(
      value: value,
      decoration: InputDecoration(
        labelText: label,
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
      ),
      items: items
          .map(
            (item) => DropdownMenuItem<String>(
              value: item.value,
              child: Text(item.labelAr),
            ),
          )
          .toList(),
      onChanged: onChanged,
    );
  }
}
