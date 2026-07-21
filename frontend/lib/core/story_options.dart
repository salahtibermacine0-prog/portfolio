class OptionItem {
  const OptionItem({required this.labelAr, required this.value});

  final String labelAr;
  final String value;
}

const ageOptions = <OptionItem>[
  OptionItem(labelAr: '3–5 سنوات', value: '3-5'),
  OptionItem(labelAr: '6–8 سنوات', value: '6-8'),
  OptionItem(labelAr: '9–12 سنة', value: '9-12'),
];

const categoryOptions = <OptionItem>[
  OptionItem(labelAr: 'مغامرة', value: 'adventure'),
  OptionItem(labelAr: 'حيوانات', value: 'animals'),
  OptionItem(labelAr: 'خيال', value: 'fantasy'),
  OptionItem(labelAr: 'غابة', value: 'forest'),
  OptionItem(labelAr: 'بحر', value: 'sea'),
  OptionItem(labelAr: 'فضاء', value: 'space'),
  OptionItem(labelAr: 'قبل النوم', value: 'bedtime'),
  OptionItem(labelAr: 'تعليمية', value: 'educational'),
  OptionItem(labelAr: 'قيم وأخلاق', value: 'values'),
  OptionItem(labelAr: 'أميرات', value: 'princesses'),
  OptionItem(labelAr: 'فرسان', value: 'knights'),
  OptionItem(labelAr: 'إسلامية', value: 'islamic'),
];

const durationOptions = <OptionItem>[
  OptionItem(labelAr: '5 دقائق', value: '5'),
  OptionItem(labelAr: '10 دقائق', value: '10'),
  OptionItem(labelAr: '15 دقيقة', value: '15'),
];

const goalOptions = <OptionItem>[
  OptionItem(labelAr: 'الصدق', value: 'honesty'),
  OptionItem(labelAr: 'الشجاعة', value: 'courage'),
  OptionItem(labelAr: 'التعاون', value: 'cooperation'),
  OptionItem(labelAr: 'الاحترام', value: 'respect'),
  OptionItem(labelAr: 'النظافة', value: 'cleanliness'),
  OptionItem(labelAr: 'الصبر', value: 'patience'),
  OptionItem(labelAr: 'الثقة بالنفس', value: 'confidence'),
  OptionItem(labelAr: 'حب التعلم', value: 'love_of_learning'),
  OptionItem(labelAr: 'مساعدة الآخرين', value: 'helping_others'),
];
