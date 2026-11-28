export default [
  {
    id: 'intro',
    type: 'prose',
    paragraphs: 2,
    references: ["Qur'an 5:6", 'Sahih Bukhari 135'],
  },
  {
    id: 'verse',
    type: 'verse',
    reference: "Qur'an 5:6",
    arabic:
      'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ',
  },
  {
    id: 'uthmanHadith',
    type: 'hadith',
    reference: 'Sahih Bukhari 159',
  },
  {
    id: 'niyyah',
    type: 'step',
    figure: 'hands',
    references: ['Sahih Bukhari 1', 'Abu Dawud 101'],
    recitations: [
      {
        arabic: 'بِسْمِ اللَّهِ',
        reference: 'Abu Dawud 101',
      },
    ],
  },
  {
    id: 'hands',
    type: 'step',
    figure: 'hands',
    references: ['Sahih Bukhari 159'],
  },
  {
    id: 'mouth',
    type: 'step',
    figure: 'mouth',
    references: ['Sahih Bukhari 159'],
  },
  {
    id: 'nose',
    type: 'step',
    figure: 'nose',
    references: ['Sahih Bukhari 159', 'Sahih Bukhari 161'],
  },
  {
    id: 'face',
    type: 'step',
    figure: 'face',
    references: ["Qur'an 5:6", 'Sahih Bukhari 159'],
  },
  {
    id: 'arms',
    type: 'step',
    figure: 'arms',
    references: ["Qur'an 5:6", 'Sahih Bukhari 159'],
  },
  {
    id: 'head',
    type: 'step',
    figure: 'head',
    references: ["Qur'an 5:6", 'Sahih Bukhari 185'],
  },
  {
    id: 'ears',
    type: 'step',
    figure: 'ears',
    references: ['Abu Dawud 135', 'Al-Tirmidhi 36'],
  },
  {
    id: 'feet',
    type: 'step',
    figure: 'feet',
    references: ["Qur'an 5:6", 'Sahih Bukhari 163', 'Sahih Bukhari 159'],
  },
  {
    id: 'dua',
    type: 'step',
    figure: 'hands',
    references: ['Al-Tirmidhi 55'],
    recitations: [
      {
        arabic:
          'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        reference: 'Al-Tirmidhi 55',
      },
    ],
  },
  {
    id: 'differences',
    type: 'positions',
    items: [
      { reference: "Qur'an 5:6 · Sahih Bukhari 185" },
      { reference: "Qur'an 5:6 · Sahih Bukhari 159" },
    ],
  },
  {
    id: 'nullifiers',
    type: 'points',
    items: [
      { reference: 'Sahih Bukhari 135 · Sahih Bukhari 137' },
      { reference: 'Abu Dawud 203' },
      { reference: "Qur'an 4:43" },
      { reference: 'Abu Dawud 181' },
    ],
  },
  {
    id: 'tayammum',
    type: 'prose',
    paragraphs: 2,
    references: ["Qur'an 5:6", 'Sahih Bukhari 338'],
  },
  { id: 'next', type: 'slot' },
]
