export const projects = [
  {
    id: '1',
    slug: '200-mosques-nationwide',
    name: {
      en: '200+ Mosques Built Nationwide',
      ar: '200+ مسجد تم بناؤه على مستوى الدولة',
    },
    location: 'Philippines (Ilocos North to Tawi-Tawi)',
    category: 'mosque' as const,
    purpose: {
      en: 'Establishing houses of worship and community centers for Muslim communities across the Philippines',
      ar: 'إنشاء دور العبادة والمراكز المجتمعية للمجتمعات الإسلامية في جميع أنحاء الفلبين',
    },
    impact: {
      en: 'Provided spiritual homes for hundreds of thousands of Filipino Muslims, from the northern regions of Luzon to the southern islands of Mindanao',
      ar: 'وفرت بيوت روحية لمئات الآلاف من المسلمين الفلبينيين، من المناطق الشمالية من لوزون إلى الجزر الجنوبية من ميندان Cao',
    },
    images: ['/images/projects/mosques-nationwide.jpg'],
    year: '1988-Present',
    stats: {
      beneficiaries: '500,000+',
    },
  },
  {
    id: '2',
    slug: 'grand-mosque-zamboanga',
    name: {
      en: 'The Grand Mosque (Masjeed Salahiddin)',
      ar: 'المسجد الكبير (مسجد صلاح الدين)',
    },
    location: 'Sta. Barbara, Zamboanga City',
    category: 'mosque' as const,
    purpose: {
      en: 'A landmark mosque serving as the central place of worship for the Muslim community in Zamboanga City',
      ar: 'مسجد بارز يعمل كمكان عبادة مركزي للمجتمع الإسلامي في مدينة زامبوانجا',
    },
    impact: {
      en: 'Serves thousands of worshippers and has become an iconic symbol of Islamic faith in Western Mindanao',
      ar: 'يخدم آلاف المصلين وأصبح رمزاً مميزاً للإيمان الإسلامي في غرب ميندانو',
    },
    images: ['/images/projects/grand-mosque.jpg'],
    year: '2000s',
    stats: {
      area: '35x30m',
    },
  },
  {
    id: '3',
    slug: 'darul-maaref-baguio',
    name: {
      en: 'Darul Ma\'aref Mosque & Islamic Center',
      ar: 'مسجد ومركز دار المعارف الإسلامي',
    },
    location: 'Baguio City',
    category: 'mosque' as const,
    purpose: {
      en: 'Providing a center for worship and Islamic education in the mountain city of Baguio',
      ar: 'توفير مركز للعبادة والتعليم الإسلامي في مدينة باغيو الجبلية',
    },
    impact: {
      en: 'Serves the Muslim community in Northern Luzon with both religious and educational facilities',
      ar: 'يخدم المجتمع الإسلامي في شمال لوزون بمرافق دينية وتعليمية',
    },
    images: ['/images/projects/darul-maaref.jpg'],
    year: '2000s',
  },
  {
    id: '4',
    slug: 'tetuan-mercy-centre',
    name: {
      en: 'School Tetuan Mercy Centre',
      ar: 'مركز تيتوان ميرسي',
    },
    location: 'Tetuan, Zamboanga City',
    category: 'school' as const,
    purpose: {
      en: 'Comprehensive educational and community center including school, clinic, dormitory, and multipurpose hall',
      ar: 'مركز تعليمي ومجتمعي شامل يشمل مدرسة وعيادة ومسكن وقاعة متعددة الأغراض',
    },
    impact: {
      en: 'Provides quality education, healthcare, and community services to hundreds of students and families',
      ar: 'يوفر تعليماً جيداً ورعاية صحية وخدمات مجتمعية لمئات الطلاب والأسر',
    },
    images: [
      '/images/projects/tetuan-school.jpg',
      '/images/projects/tetuan-clinic.jpg',
      '/images/projects/tetuan-dorm.jpg',
      '/images/projects/tetuan-hall.jpg',
    ],
    year: '2013',
    stats: {
      area: '4,650 sqm developed (9,270 sqm total lot)',
    },
  },
  {
    id: '5',
    slug: 'asia-academic-iligan',
    name: {
      en: 'Asia Academic Iligan',
      ar: 'أكاديمية آسيا إيليجان',
    },
    location: 'Iligan City',
    category: 'school' as const,
    purpose: {
      en: 'Modern educational institution providing quality Islamic education',
      ar: 'مؤسسة تعليمية حديثة توفر تعليماً إسلامياً عالي الجودة',
    },
    impact: {
      en: 'Educates hundreds of students with a balance of academic excellence and Islamic values',
      ar: 'يثقف مئات الطلاب بتوازن من التميز الأكاديمي والقيم الإسلامية',
    },
    images: ['/images/projects/asia-iligan.jpg'],
    year: '2018',
  },
  {
    id: '6',
    slug: 'asia-academic-cotabato',
    name: {
      en: 'Asia Academic Cotabato',
      ar: 'أكاديمية آسيا كوتاباتو',
    },
    location: 'Cotabato City',
    category: 'school' as const,
    purpose: {
      en: 'Comprehensive educational campus with schools, dormitories, and clinic',
      ar: 'حرم تعليمي شامل مع مدارس ومساكن وعيادة',
    },
    impact: {
      en: 'Serves students across BARMM with modern educational facilities',
      ar: 'يخدم الطلاب في جميع أنحاء BARMM بمرافق تعليمية حديثة',
    },
    images: ['/images/projects/asia-cotabato.jpg'],
    year: '2016-2020',
  },
  {
    id: '7',
    slug: 'addiya-school-zamboanga',
    name: {
      en: 'Addiya School',
      ar: 'مدرسة عديّة',
    },
    location: 'Sta. Maria, Zamboanga City',
    category: 'school' as const,
    purpose: {
      en: 'Islamic educational institution for primary and secondary students',
      ar: 'مؤسسة تعليمية إسلامية للطلاب الابتدائيين والثانويين',
    },
    impact: {
      en: 'Provides accessible quality education rooted in Islamic values',
      ar: 'يوفر تعليماً جيداً يسهل الوصول إليه متجذراً في القيم الإسلامية',
    },
    images: ['/images/projects/addiya.jpg'],
    year: '2023',
  },
  {
    id: '8',
    slug: 'asia-academic-ipil',
    name: {
      en: 'Asia Academic Ipil',
      ar: 'أكاديمية آسيا إيبيل',
    },
    location: 'Ipil, Zamboanga Sibugay',
    category: 'school' as const,
    purpose: {
      en: 'Educational institution serving the Muslim community in Zamboanga Sibugay',
      ar: 'مؤسسة تعليمية تخدم المجتمع الإسلامي في زامبوانجا سيبوجاي',
    },
    impact: {
      en: 'Brings quality education to a growing community in need',
      ar: 'يجلب التعليم الجيد إلى مجتمع متنامٍ في حاجة',
    },
    images: ['/images/projects/asia-ipil.jpg'],
    year: '2017',
  },
];

export const stats = {
  years: 35,
  mosques: 200,
  projects: 400,
  beneficiaries: 500000,
};
