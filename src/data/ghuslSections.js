export default [
  {
    id: 'intro',
    type: 'prose',
    paragraphs: 2,
    references: ["Qur'an 5:6", 'Sahih Bukhari 248'],
  },
  {
    id: 'when',
    type: 'points',
    items: [
      { reference: "Qur'an 5:6 · Sahih Bukhari 291" },
      { reference: "Qur'an 2:222 · Sahih Bukhari 306" },
      { reference: 'Abu Dawud 355' },
      { reference: 'Sahih Bukhari 877' },
    ],
  },
  {
    id: 'aishaHadith',
    type: 'hadith',
    reference: 'Sahih Bukhari 248',
  },
  {
    id: 'niyyah',
    type: 'step',
    figure: 'hands',
    references: ['Sahih Bukhari 1'],
  },
  {
    id: 'washPrivate',
    type: 'step',
    figure: 'hands',
    references: ['Sahih Bukhari 248'],
  },
  {
    id: 'wuduStep',
    type: 'step',
    figure: 'face',
    references: ['Sahih Bukhari 248', 'Sahih Bukhari 260'],
  },
  {
    id: 'headStep',
    type: 'step',
    figure: 'ghusl-wash',
    references: ['Sahih Bukhari 248'],
  },
  {
    id: 'bodyStep',
    type: 'step',
    figure: 'ghusl-wash',
    references: ['Sahih Bukhari 248', 'Sahih Bukhari 168'],
  },
  {
    id: 'differences',
    type: 'positions',
    items: [
      { reference: "Qur'an 5:6 · Sahih Bukhari 248" },
      { reference: "Qur'an 5:6 · Sahih Bukhari 260" },
    ],
  },
  { id: 'next', type: 'slot' },
]
