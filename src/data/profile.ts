export type WorkflowStep = {
  id: string;
  label: string;
  title: string;
  summary: string;
  outcome: string;
};

export type PortfolioItem = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  metaLine: string;
  description: string;
  details: string[];
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
  demoUrl?: string;
  workflow?: WorkflowStep[];
};

export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const REAL_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-26_at_8.08.35_AM_c138b926.jpeg';

export const REAL_CV_PDF_URL =
  '/assets/aistudio/Ahmed_Saber_Ahmed_-_IT_Technical_Support_CV_b94e7ae0.pdf';

export const LIVE_APP_URL =
  'https://ai.studio/apps/4e5ee72b-2ae6-4604-b2d8-6fb97a4b7084';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/ahmed-saber-999657424';

export const WHATSAPP_NUMBER_INTL = '201065181052';

export function buildWhatsAppUrl(customMessage?: string) {
  const defaultMsg = 'أهلاً أحمد، تواصلت معك من خلال البورتفوليو الخاص بك.';
  const text = (customMessage && customMessage.trim()) || defaultMsg;
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(text)}`;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_workspace_editorial_1798263280940.jpg',
  laqetak: '/src/assets/images/project_laqetak_showcase_1798263282792.jpg',
  workflow: '/src/assets/images/project_workflow_mis_1798263281432.jpg',
  figma: '/src/assets/images/project_ux_figma_1798263282347.jpg',
} as const;

export const PROFILE = {
  shortName: 'Ahmed Saber',
  fullName: 'Ahmed Saber',
  fullNameAr: 'أحمد صابر أحمد',
  fullNameEn: 'AHMED SABER AHMED',
  initials: 'AS',
  role: 'IT Technical Support | Help Desk',
  roleAr: 'دعم فني وتكنولوجيا المعلومات · نظم المعلومات الإدارية',
  degree: 'بكالوريوس نظم المعلومات الإدارية (MIS)',
  graduationYear: '2026',
  institution: 'معاهد العبور العالي (Higher Institute of Obour)',
  location: 'بنها، مصر',
  email: 'ahmedsaberr43@gmail.com',
  phone: '01065181052',
  linkedin: LINKEDIN_URL,
  linkedinLabel: 'linkedin.com/in/ahmed-saber-999657424',
  cvPdfUrl: REAL_CV_PDF_URL,
  liveAppUrl: LIVE_APP_URL,
  defaultPhotoUrl: REAL_PHOTO_URL,
  bio: 'خريج نظم المعلومات الإدارية (2026) بأساس تقني قوي في تطوير التطبيقات، أتمتة سير العمل، واستكشاف أعطال الأنظمة. أجمع بين مهارات التواصل مع العملاء والخبرة العملية في الهاردوير وأنظمة التشغيل والشبكات الأساسية ودعم المستخدمين عن بُعد.',
  cvNote: 'السيرة الذاتية المحدثة لدور IT Technical Support / Help Desk متاحة للعرض والتحميل المباشر بصيغة PDF أو عبر صفحة السيرة الذاتية المنسقة.',
} as const;

export const HERO_SUMMARY_STRIP = [
  {label: 'الدور المستهدف', value: 'IT Technical Support · Help Desk'},
  {label: 'العمل الحالي', value: 'فري لانس'},
  {label: 'المشروع الرئيسي', value: 'مفقودات / لقيتك (Flutter & Firebase)'},
  {label: 'المؤهل والإقامة', value: 'MIS 2026 · بنها، مصر'},
] as const;

export const MARQUEE_ITEMS = [
  'IT Technical Support',
  'Help Desk',
  'Windows & Hardware',
  'TCP/IP Networking',
  'CMD & PowerShell',
  'AnyDesk & Remote Desktop',
  'n8n Automation',
  'Flutter & Dart',
  'Firebase',
  'Figma UI/UX',
] as const;

export const DIAGNOSTIC_COMMANDS = [
  {
    cmd: 'ipconfig /all',
    title: 'فحص إعدادات الشبكة',
    desc: 'عرض عنوان IP والـ Gateway و DNS للتحقق من اتصال الجهاز.',
  },
  {
    cmd: 'ping 8.8.8.8',
    title: 'اختبار الاتصال بالإنترنت',
    desc: 'التأكد من وصول الحزم وسرعة الاستجابة وتشخيص الانقطاع.',
  },
  {
    cmd: 'tracert google.com',
    title: 'تتبع مسار الشبكة',
    desc: 'تحديد النقطة التي يحدث عندها بطء أو فقدان في الاتصال.',
  },
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'vodafone',
    role: 'Customer Service & Call Center Representative',
    company: 'Vodafone',
    location: 'مدينة السادس من أكتوبر، مصر',
    period: 'نوفمبر 2026 – حتى الآن',
    highlights: [
      'التعامل باحترافية مع حجم كبير من استفسارات العملاء وتحديد الأسباب الجذرية وتقديم حلول عملية خطوة بخطوة.',
      'توثيق المشكلات بدقة وتصعيد الحالات المعقدة وفق الإجراءات المعتمدة مع الحفاظ على مستوى عالٍ من رضا العملاء.',
      'شرح المعلومات التقنية والخدمية بأسلوب بسيط وواضح يسهل فهمه من قِبل المستخدمين.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'hardware-os',
    index: '01',
    title: 'الهاردوير وأنظمة التشغيل',
    subtitle: 'Hardware & Operating Systems',
    items: [
      'مكونات الحاسب الأساسية (CPU, RAM, HDD/SSD)',
      'تثبيت البرامج واستكشاف أعطال Windows (التثبيت، التعريفات، الصلاحيات، والأداء)',
      'دعم مستخدمي هواتف Android و iOS',
    ],
  },
  {
    id: 'networking',
    index: '02',
    title: 'أساسيات الشبكات',
    subtitle: 'Networking Basics',
    items: [
      'IP Address · DNS · DHCP · Default Gateway · Subnet Mask · TCP/IP',
      'أساسيات شبكات LAN / WAN',
      'استكشاف وإصلاح أعطال الراوتر و Wi-Fi',
    ],
  },
  {
    id: 'cli',
    index: '03',
    title: 'أدوات سطر الأوامر',
    subtitle: 'Command Line Tools',
    items: [
      'أساسيات CMD و PowerShell لفحص الأنظمة',
      'تشخيص الشبكات باستخدام ping و ipconfig و tracert',
    ],
  },
  {
    id: 'troubleshooting',
    index: '04',
    title: 'استكشاف الأعطال التقنية',
    subtitle: 'IT Troubleshooting',
    items: [
      'حل مشكلات انقطاع الاتصال بالإنترنت',
      'تشخيص بطء أداء أجهزة الحاسب',
      'إعداد وحل أعطال الطابعات (التثبيت، التعريفات، قائمة الانتظار)',
    ],
  },
  {
    id: 'remote-support',
    index: '05',
    title: 'الدعم الفني والأدوات عن بُعد',
    subtitle: 'Support & Remote Tools',
    items: [
      'أساسيات Remote Desktop و AnyDesk',
      'توثيق الأعطال وإجراءات التصعيد ومفاهيم أنظمة التذاكر (Ticketing)',
      'وعي بأساسيات إطار ITIL',
    ],
  },
  {
    id: 'software-automation',
    index: '06',
    title: 'البرمجيات والأتمتة والإنتاجية',
    subtitle: 'Software & Productivity',
    items: [
      'Microsoft Office: Word, Excel, PowerPoint (متوسط)',
      'أساسيات أتمتة سير العمل عبر n8n',
      'تصحيح الأخطاء (Debugging) وأساسيات قواعد البيانات والمصادقة في Firebase',
      'أساسيات اختبار واجهات برمجة التطبيقات (API Testing)',
    ],
  },
  {
    id: 'soft-skills',
    index: '07',
    title: 'المهارات الشخصية',
    subtitle: 'Soft Skills',
    items: [
      'الاستماع الفعّال والتواصل الواضح',
      'الصبر والهدوء تحت الضغط',
      'التفكير المنظم لحل المشكلات وإدارة الوقت',
    ],
  },
];

export const LANGUAGES = [
  {name: 'العربية', level: 'اللغة الأم (Native)'},
  {name: 'الإنجليزية', level: 'متوسط (Intermediate — B1)'},
] as const;

export const GRADUATION_PROJECT: PortfolioItem = {
  id: 'laqetak',
  index: '01',
  title: 'مفقودات / لقيتك',
  subtitle: 'تطبيق موبايل عن المفقودات — مشروع التخرج',
  category: 'مشروع التخرج',
  metaLine: 'Flutter · Dart · Firebase · Figma · 2026',
  description:
    'تصميم وبناء تطبيق موبايل لمساعدة المستخدمين على الإبلاغ عن الأغراض المفقودة أو المعثور عليها وتتبعها واستردادها عبر واجهة منظمة ومزامنة لحظية.',
  details: [
    'تصميم واجهة منظمة لتسجيل البلاغات وتتبع المفقودات وإرجاعها لأصحابها بسرعة ووضوح.',
    'تنفيذ نظام المصادقة (User Authentication) ومزامنة البيانات لحظياً عبر Firebase.',
    'تصميم النماذج الأولية باستخدام Figma، وإجراء Debugging ومعالجة الأخطاء واختبارات قابلية الاستخدام لضمان استقرار التطبيق على الأجهزة المختلفة.',
  ],
  imageUrl: IMAGES.laqetak,
  imageAlt: 'عرض تطبيقي لتصميم مشروع التخرج مفقودات لقيتك على هاتف ذكي',
  aspectClass: 'aspect-[16/9]',
  demoUrl: LIVE_APP_URL,
  workflow: [
    {
      id: 'report',
      label: '01. تسجيل البلاغ',
      title: 'إدخال منظم للغرض المفقود أو المعثور عليه',
      summary:
        'يحدد المستخدم حالة الغرض مع وصف واضح والفئة والموقع التقريبي، فتُحفظ البيانات بشكل مهيكل يسهل البحث فيه ومزامنته عبر Firebase.',
      outcome: 'النتيجة: بلاغ موثق ومنظم بدلاً من المنشورات العشوائية.',
    },
    {
      id: 'match',
      label: '02. المطابقة والتتبع',
      title: 'ربط البلاغات المتقاربة ومتابعة الحالة لحظياً',
      summary:
        'تظهر البلاغات المطابقة بسرعة مع تحديث فوري للحالة عبر مزامنة البيانات اللحظية لتقليل وقت البحث اليدوي.',
      outcome: 'النتيجة: وصول أسرع للنتائج المحتملة.',
    },
    {
      id: 'handover',
      label: '03. التحقق والاسترداد',
      title: 'مصادقة المستخدمين وتأكيد الملكية بأمان',
      summary:
        'تُؤمَّن الحسابات عبر نظام المصادقة وتُراجع التفاصيل المميزة قبل تنسيق التسليم وإغلاق البلاغ.',
      outcome: 'النتيجة: إرجاع موثوق وتجربة مستقرة على مختلف الأجهزة.',
    },
  ],
};

export const FOCUS_AREAS: PortfolioItem[] = [
  {
    id: 'mis-support',
    index: '02',
    title: 'الدعم الفني وتشغيل الأنظمة',
    subtitle: 'Hardware, Windows, Networking & Remote Support',
    category: 'تخصص عملي',
    metaLine: 'IT Support · Help Desk · Networking · AnyDesk',
    description:
      'تشخيص أعطال الحاسب وأنظمة Windows ومشكلات الشبكات والطابعات، مع توثيق منظم ودعم واضح للمستخدمين عن بُعد ومباشرةً.',
    details: [
      'استخدام CMD و PowerShell لفحص الأنظمة وأوامر ping و ipconfig و tracert لتشخيص الشبكات.',
      'توثيق الحالات بدقة وتطبيق إجراءات التصعيد ومفاهيم أنظمة التذاكر وأساسيات ITIL.',
      'تقديم دعم متوازن يجمع بين الدقة التقنية والتواصل المريح مع المستخدمين.',
    ],
    imageUrl: IMAGES.workflow,
    imageAlt: 'جهاز لوحي يعرض مخطط تدفق عمليات رقمي على مكتب داكن',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'ux-figma',
    index: '03',
    title: 'التطبيقات والأتمتة وتجربة المستخدم',
    subtitle: 'Flutter, Firebase, n8n & Figma Prototyping',
    category: 'اهتمام تقني',
    metaLine: 'Figma · Firebase · n8n · API Testing',
    description:
      'الربط بين تجربة المستخدم الواضحة وأتمتة سير العمل عبر n8n وقواعد بيانات Firebase وبناء النماذج الأولية باستخدام Figma.',
    details: [
      'إعداد تدفقات شاشات ونماذج أولية واضحة في Figma قبل التطوير.',
      'فهم عملي لقواعد بيانات Firebase والمصادقة واختبار الـ API وتصحيح الأخطاء.',
      'بناء تدفقات أتمتة بسيطة باستخدام n8n لتقليل العمل اليدوي المتكرر.',
    ],
    imageUrl: IMAGES.figma,
    imageAlt: 'طبقات زجاجية هندسية تعبر عن تصميم واجهات وتجربة المستخدم',
    aspectClass: 'aspect-[4/3]',
  },
];

export const QUICK_WHATSAPP_TEMPLATES = [
  'أهلاً أحمد، عندي فرصة عمل مناسبة في مجال IT Support / Help Desk.',
  'أهلاً أحمد، حابب أتواصل معاك بخصوص مشروع التخرج (مفقودات / لقيتك).',
  'أهلاً أحمد، ممكن نحدد مكالمة قصيرة للتعارف والمقابلة؟',
] as const;

export const QUICK_AI_PROMPTS = [
  'ما هي خبرة أحمد الحالية في Vodafone؟',
  'ما هي مهارات أحمد في الشبكات والدعم الفني؟',
  'ما هو رابط وتقنيات مشروع التخرج؟',
  'كيف أتواصل مع أحمد عبر واتساب أو لينكدإن؟',
] as const;
