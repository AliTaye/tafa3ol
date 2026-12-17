/**
 * اللقاءات: أضف لقاءً جديدًا كعنصر في هذه القائمة فقط.
 * id: الرقم الظاهر في «لقاء تفاعل #...» (لا تكرر الرقم)
 * status: "past" أو "upcoming" — مستقل عن وجود رابط التغطية.
 * coverageUrl: رابط تغطية X، أو null؛ تتحول البطاقة تلقائيًا إلى رابط عند إضافته.
 * cover: مسار صورة الغلاف، أو null للخلفية الافتراضية.
 * dateLabel/location: النصوص المعروضة كما هي، وليس مطلوبًا تحديد تاريخ فعلي للقاءات القادمة.
 */
const scheduledMeetups = [
  {
    id: 5,
    title: 'تجربة عمل مع أبو بكر عيدروس',
    description: 'يحاور علي طيب ضيفه حول تجربة العمل في UX/UI، والتحديات في بيئة العمل، وتوظيف الذكاء الاصطناعي، والأدوات والمنهجيات المستخدمة.',
    status: 'past',
    dateLabel: '16 ديسمبر، 8 مساءً',
    location: 'أونلاين عبر Google Meet',
    cover: 'pics/work-experience-5.jpeg',
    imageAlt: 'إعلان اللقاء الخامس مع أبو بكر عيدروس والمحاوِر علي طيب',
    coverageUrl: null,
    sponsor: null,
  },
  {
    id: 4,
    title: 'تجربة سوق: أبعاد التجربة',
    description: 'جلسة حوارية مع م. محمد الشريف، مؤسس أبعاد التجربة، حول سوق التجربة',
    status: 'past',
    dateLabel: 'الإثنين 23 / 11',
    location: 'مكة • سكاي أوفيس',
    cover: 'pics/ex-dimes.jpg',
    imageAlt: 'إعلان تجربة سوق',
    coverageUrl: 'https://x.com/tafa3ol_com/status/2125023528240160852',
    sponsor: { label: 'برعاية سكاي أوفيس', style: 'sky' },
  },
  {
    id: 3,
    title: 'تجربة المستخدم الاصطناعي',
    description: 'ماذا لو كان المستخدم هو الذكاء الاصطناعي؟ كيف سنقدم له تجربة مستخدم أفضل؟',
    status: 'past',
    dateLabel: 'الإثنين 04 / 11',
    location: 'مكة • سكاي أوفيس',
    cover: 'pics/aiuser-image.jpeg',
    imageAlt: 'غلاف تجربة المستخدم الاصطناعي',
    coverageUrl: 'https://x.com/tafa3ol_com/status/2119051219658305539',
    sponsor: { label: 'برعاية سكاي أوفيس', style: 'sky' },
  },
  {
    id: 2,
    title: 'التصميم المقنع',
    description: 'نظرة في علم النفس السلوكي ومبادئ التأثير والإقناع الإدراكي في بناء التجربة',
    status: 'past',
    dateLabel: 'الإثنين 05 / 10',
    location: 'مكة • سكاي أوفيس',
    cover: 'pics/Persuasive design pic.jpg',
    imageAlt: 'غلاف التصميم الإقناعي',
    coverageUrl: 'https://x.com/tafa3ol_com/status/2107874249327169679',
    sponsor: { label: 'برعاية سكاي أوفيس', style: 'sky' },
  },
  {
    id: 1,
    title: 'AI & IA',
    description: 'استعراض تجارب نخبة من التقنيين لأدوات الذكاء الاصطناعي، واستعراض مفهوم معمارية المعلومات',
    status: 'past',
    dateLabel: 'الأحد 20 / 9',
    location: 'مكة • سكاي أوفيس',
    cover: 'pics/tafa3ol-1st.jpeg',
    imageAlt: 'غلاف AI & IA',
    // الغلاف الأول يستخدم كلاسات Tailwind بدل inline style كما في النسخة الأصلية.
    coverTreatment: 'utility',
    coverageUrl: 'https://x.com/tafa3ol_com/status/2102426083064975491?s=20',
    sponsor: { label: 'برعاية زد', style: 'emerald' },
  },
];

// تبقى التشويقة أول بطاقة، ويُحجز لها الرقم التالي تلقائيًا.
const teaser = {
  id: Math.max(0, ...scheduledMeetups.map(({ id }) => id)) + 1,
  title: 'لقاؤنا الجاي مفاجأة!',
  description: 'وش تتوقعون موضوع اللقاء؟ خلّوا تخميناتكم في مجتمع الواتساب، وبنكشف التفاصيل قريبًا.',
  status: 'upcoming',
  dateLabel: 'قريبًا',
  location: 'نعلن المكان قريبًا',
  cover: null,
  coverageUrl: null,
  sponsor: null,
};

export const meetups = [teaser, ...scheduledMeetups];
