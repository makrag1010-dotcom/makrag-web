import type { PortfolioData } from '../types';

export const DEFAULT_PASSCODE_HASH = 'hash_735404011'; // Default optional passcode: "1234"

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  version: 1,
  updatedAt: '2026-12-19T13:00:00.000Z',
  identity: {
    brandName: 'Makrageh',
    logoUrl: '',
    tagline: {
      ar: 'استوديو مستقل للهوية البصرية، التغليف، الدعاية، الفيديو والويب.',
      en: 'Independent studio for brand identity, packaging, signage, film, and web.',
    },
    location: {
      ar: 'الرياض · متاح للمشاريع عن بُعد حول العالم',
      en: 'Riyadh · Available remotely worldwide',
    },
    copyright: {
      ar: '© 2026 Makrageh. جميع الحقوق محفوظة.',
      en: '© 2026 Makrageh. All rights reserved.',
    },
  },
  hero: {
    kicker: {
      ar: 'تصميم متكامل للعلامات التجارية',
      en: 'Multidisciplinary Design Practice',
    },
    headline: {
      ar: 'نصوغ الهوية والطباعة والفيديو والويب في تجربة واحدة متسقة.',
      en: 'Crafting identity, print, motion, and web into one cohesive system.',
    },
    subtitle: {
      ar: 'أساعد العلامات الطموحة والشركات الناشئة على الظهور بلغة بصرية واضحة — من الشعار وعلبة المنتج إلى اللوحة الطرقية، الفيلم الإعلاني، والمتجر الإلكتروني.',
      en: 'I partner with ambitious brands and founders to build unmistakable visual systems — from logos and product packaging to outdoor signage, commercial film, and high-converting stores.',
    },
    primaryCta: {
      ar: 'استعرض الأعمال',
      en: 'Explore Work',
    },
    secondaryCta: {
      ar: 'اطلب عرض سعر',
      en: 'Request a Quote',
    },
    featuredLabel: {
      ar: 'أعمال مختارة عبر التخصصات الستة',
      en: 'Selected work across six disciplines',
    },
    stats: [
      {
        id: 'stat-projects',
        value: '68+',
        label: {
          ar: 'مشروع وهوية مكتملة',
          en: 'Completed Projects',
        },
      },
      {
        id: 'stat-disciplines',
        value: '06',
        label: {
          ar: 'تخصصات إبداعية متكاملة',
          en: 'Core Disciplines',
        },
      },
      {
        id: 'stat-clients',
        value: '34+',
        label: {
          ar: 'عميل وعلامة تجارية',
          en: 'Brand Partners',
        },
      },
      {
        id: 'stat-experience',
        value: '07',
        label: {
          ar: 'سنوات خبرة عملية',
          en: 'Years Experience',
        },
      },
    ],
  },
  about: {
    kicker: {
      ar: 'نبذة عن المصمم',
      en: 'About the Designer',
    },
    name: {
      ar: 'Makrageh',
      en: 'Makrageh',
    },
    role: {
      ar: 'مصمم هويات بصرية، تغليف، موشن، وواجهات رقمية',
      en: 'Multidisciplinary Designer & Brand Partner',
    },
    bio: {
      ar: 'أعمل بشكل مستقل مع الشركات الناشئة والعلامات الطموحة لبناء حضور بصري متكامل يجمع بين وضوح الاستراتيجية ودقة التنفيذ — من الشعار وعلب المنتجات والمطبوعات إلى اللوحات الإعلانية وإنتاج الفيديو والمواقع والمتاجر الإلكترونية.',
      en: 'I partner directly with founders and ambitious brands to craft cohesive visual identities — bridging strategy and production across logos, packaging, print, signage, motion film, and modern web storefronts.',
    },
    avatarUrl: '',
    avatarSize: 200,
    facts: [
      {
        id: 'fact-exp',
        label: { ar: 'الخبرة العملية', en: 'Experience' },
        value: { ar: '+7 سنوات', en: '7+ Years' },
      },
      {
        id: 'fact-loc',
        label: { ar: 'المقر والتغطية', en: 'Location' },
        value: { ar: 'الرياض · عن بُعد عالمياً', en: 'Riyadh · Worldwide' },
      },
      {
        id: 'fact-focus',
        label: { ar: 'التخصصات', en: 'Focus' },
        value: { ar: 'هوية · تغليف · فيديو · ويب', en: 'Identity · Print · Film · Web' },
      },
      {
        id: 'fact-avail',
        label: { ar: 'الحالة', en: 'Availability' },
        value: { ar: 'متاح للمشاريع الجديدة', en: 'Open for New Projects' },
      },
    ],
  },
  sections: [
    {
      id: 'hero',
      visible: true,
      label: { ar: 'الواجهة الرئيسية', en: 'Hero Section' },
    },
    {
      id: 'about',
      visible: true,
      label: { ar: 'نبذة عني', en: 'About / Bio' },
    },
    {
      id: 'clients',
      visible: true,
      label: { ar: 'شعارات العملاء', en: 'Clients Strip' },
    },
    {
      id: 'services',
      visible: true,
      label: { ar: 'الخدمات', en: 'Services' },
    },
    {
      id: 'portfolio',
      visible: true,
      label: { ar: 'معرض الأعمال', en: 'Portfolio' },
    },
    {
      id: 'process',
      visible: true,
      label: { ar: 'آلية العمل', en: 'Process' },
    },
    {
      id: 'contact',
      visible: true,
      label: { ar: 'التواصل', en: 'Contact' },
    },
  ],
  categories: [
    {
      key: 'branding',
      label: { ar: 'الشعارات والهويات', en: 'Branding' },
    },
    {
      key: 'packaging',
      label: { ar: 'التغليف والمطبوعات', en: 'Packaging & Print' },
    },
    {
      key: 'signage',
      label: { ar: 'اللوحات الدعائية', en: 'Signage' },
    },
    {
      key: 'social',
      label: { ar: 'التواصل الاجتماعي', en: 'Social Media' },
    },
    {
      key: 'video',
      label: { ar: 'إنتاج الفيديو', en: 'Video Production' },
    },
    {
      key: 'web',
      label: { ar: 'المواقع والمتاجر', en: 'Web & E-Commerce' },
    },
  ],
  clients: [
    {
      id: 'client-1',
      name: { ar: 'مجموعة أورا المعمارية', en: 'Aura Group' },
      sector: { ar: 'العمارة والتطوير', en: 'Architecture' },
      url: 'https://example.com/aura',
      monogram: 'AU',
    },
    {
      id: 'client-2',
      name: { ar: 'محمصة فيلفيت كرو', en: 'Velvet Crow' },
      sector: { ar: 'القهوة المختصة', en: 'Specialty Coffee' },
      url: 'https://example.com/velvet-crow',
      monogram: 'VC',
    },
    {
      id: 'client-3',
      name: { ar: 'كونسبت ستور بلازا', en: 'Concept Plaza' },
      sector: { ar: 'التجزئة والموضة', en: 'Retail & Concept' },
      url: 'https://example.com/concept',
      monogram: 'CP',
    },
    {
      id: 'client-4',
      name: { ar: 'أكسيوم ديزاين', en: 'Axiom Design' },
      sector: { ar: 'استوديو إبداعي', en: 'Design Studio' },
      url: 'https://example.com/axiom',
      monogram: 'AX',
    },
    {
      id: 'client-5',
      name: { ar: 'كينتيك فورم', en: 'Kinetic Form' },
      sector: { ar: 'الإنتاج والمنتجات', en: 'Industrial Film' },
      url: 'https://example.com/kinetic',
      monogram: 'KF',
    },
    {
      id: 'client-6',
      name: { ar: 'أركتكتشورا', en: 'Architectura' },
      sector: { ar: 'الأثاث المعاصر', en: 'Modern Furniture' },
      url: 'https://example.com/architectura',
      monogram: 'AR',
    },
  ],
  services: [
    {
      id: 'srv-branding',
      categoryKey: 'branding',
      number: '01',
      icon: 'Palette',
      title: {
        ar: 'تصميم الشعارات والعلامات التجارية',
        en: 'Logo & Brand Identity Design',
      },
      summary: {
        ar: 'بناء هوية بصرية متماسكة تشمل الشعار الأساسي والفرعي، لوحة الألوان، الخطوط، ودليل استخدام العلامة التجارية.',
        en: 'Complete visual identity systems including primary and secondary marks, color architecture, typography, and brand guidelines.',
      },
      deliverables: [
        { ar: 'تصميم الشعار بنسخه المتعددة (SVG / PDF / PNG)', en: 'Primary, icon, and monochrome logo suite' },
        { ar: 'نظام الألوان والخطوط العربية والإنجليزية', en: 'Bilingual typography and color system' },
        { ar: 'دليل هوية بصرية تطبيقي (Brand Guidelines)', en: 'Comprehensive brand guideline book' },
        { ar: 'المطبوعات الأساسية (بطاقات، أوراق رسمية، ملفات)', en: 'Core stationery and pitch templates' },
      ],
      timeline: { ar: '2 إلى 4 أسابيع', en: '2–4 weeks' },
      idealFor: {
        ar: 'الشركات الناشئة وإعادة بناء العلامات القائمة',
        en: 'Founders launching or repositioning a brand',
      },
    },
    {
      id: 'srv-packaging',
      categoryKey: 'packaging',
      number: '02',
      icon: 'Package',
      title: {
        ar: 'تصميم المنتجات، التغليف والعلب والمطبوعات',
        en: 'Product, Packaging, Boxes & Print',
      },
      summary: {
        ar: 'تصميم عبوات، علب فاخرة، ملصقات منتجات (ليبل)، بروشورات، وقوالب جاهزة للمطبعة بأعلى دقة فنية.',
        en: 'Tactile product packaging, rigid boxes, labels, brochures, and print-ready dielines built for clean press production.',
      },
      deliverables: [
        { ar: 'مخططات القص والطي الجاهزة للطباعة (Dielines)', en: 'Press-ready dielines and CMYK/Pantone files' },
        { ar: 'تصميم العلب الخارجية والملصقات والأكياس', en: 'Box, pouch, bottle label, and sleeve systems' },
        { ar: 'موك أب واقعي لمراجعة المنتج قبل الإنتاج', en: 'Photorealistic 3D product mockups' },
        { ar: 'بروشورات وكتالوجات ومواد تعريفية مطبوعة', en: 'Editorial brochures, menus, and print catalogs' },
      ],
      timeline: { ar: '1 إلى 3 أسابيع', en: '1–3 weeks' },
      idealFor: {
        ar: 'المحامص، العطور، الأغذية، والمنتجات الاستهلاكية',
        en: 'Coffee, fragrance, FMCG, and D2C retail brands',
      },
    },
    {
      id: 'srv-signage',
      categoryKey: 'signage',
      number: '03',
      icon: 'Megaphone',
      title: {
        ar: 'تصميم اللوحات الدعائية',
        en: 'Outdoor Signage & Billboards',
      },
      summary: {
        ar: 'تصميم واجهات المحلات، البنرات الخارجية، اللوحات الطرقية، وأنظمة الإرشاد الداخلي بوضوح قراءة ممتاز.',
        en: 'Storefront facades, exterior lightboxes, roadside billboards, and wayfinding banners engineered for instant legibility.',
      },
      deliverables: [
        { ar: 'واجهات محلات ولوحات بارزة ومضيئة', en: 'Storefront facade and blade sign artwork' },
        { ar: 'بنرات وإعلانات طرقية بمقاسات كبيرة', en: 'Large-format billboard and banner layouts' },
        { ar: 'لوحات معارض ومؤتمرات وأنظمة إرشاد', en: 'Exhibition booths and spatial wayfinding' },
        { ar: 'ملفات تنفيذ دقيقة بمقاسات حقيقية للمقاول', en: 'Production-scale files ready for fabrication' },
      ],
      timeline: { ar: '5 أيام إلى أسبوعين', en: '5 days–2 weeks' },
      idealFor: {
        ar: 'المعارض، المتاجر الواقعية، والحملات الإعلانية الميدانية',
        en: 'Retail locations, launches, and outdoor campaigns',
      },
    },
    {
      id: 'srv-social',
      categoryKey: 'social',
      number: '04',
      icon: 'Share2',
      title: {
        ar: 'تصميم بوسترات وإدارة حسابات التواصل الاجتماعي',
        en: 'Social Media Posters & Management',
      },
      summary: {
        ar: 'بناء سلاسل منشورات متناسقة، تقويم محتوى شهري، هوية بصرية للمنصات، وبوسترات حملات تجذب التفاعل.',
        en: 'Cohesive campaign posters, monthly content calendars, platform templates, and consistent social art direction.',
      },
      deliverables: [
        { ar: 'هوية وقوالب بصرية لإنستغرام ولينكدإن وX', en: 'Editable feed, carousel, and story systems' },
        { ar: 'تصميم بوسترات الحملات والعروض الموسمية', en: 'Campaign launch posters and promo visuals' },
        { ar: 'تخطيط تقويم المحتوى وإدارة النشر', en: 'Monthly content calendar and grid curation' },
        { ar: 'إرشادات نبرة المحتوى البصري', en: 'Visual consistency and art-direction rules' },
      ],
      timeline: { ar: 'باقات شهرية أو حسب الحملة', en: 'Monthly retainer or per campaign' },
      idealFor: {
        ar: 'العلامات الساعية لحضور رقمي متماسك ومستمر',
        en: 'Brands scaling a recognizable social presence',
      },
    },
    {
      id: 'srv-video',
      categoryKey: 'video',
      number: '05',
      icon: 'Clapperboard',
      title: {
        ar: 'إنتاج الفيديوهات الاحترافية',
        en: 'Professional Video Production',
      },
      summary: {
        ar: 'موشن جرافيك، إعلانات قصيرة للمنتجات، مونتاج سينمائي وتدريج ألوان، ومقاطع ريلز سريعة الإيقاع.',
        en: 'Motion graphics, product commercials, cinematic editing, color grading, and high-retention vertical reels.',
      },
      deliverables: [
        { ar: 'فيديوهات إعلانية وتعريفية للعلامة التجارية', en: 'Brand films and commercial product ads' },
        { ar: 'رسوم متحركة وموشن جرافيك احترافي', en: '2D/kinetic motion graphics sequences' },
        { ar: 'مونتاج ريلز وتيك توك وشورتس جاهزة للنشر', en: 'Platform-optimized vertical reels and cuts' },
        { ar: 'تصحيح الألوان وتصميم الصوت والمؤثرات', en: 'Color grading, pacing, and sound polish' },
      ],
      timeline: { ar: '1 إلى 3 أسابيع', en: '1–3 weeks' },
      idealFor: {
        ar: 'إطلاق المنتجات والحملات الإعلانية المرئية',
        en: 'Product launches and high-impact ad campaigns',
      },
    },
    {
      id: 'srv-web',
      categoryKey: 'web',
      number: '06',
      icon: 'Globe',
      title: {
        ar: 'تصميم مواقع ومتاجر إلكترونية',
        en: 'Websites & E-Commerce Design',
      },
      summary: {
        ar: 'واجهات استخدام حديثة سريعة الاستجابة، تجربة مستخدم واضحة، ومواقع ومتاجر إلكترونية متكاملة جاهزة للنمو.',
        en: 'Responsive websites, refined UX/UI systems, and full e-commerce storefronts engineered for speed and clarity.',
      },
      deliverables: [
        { ar: 'تصميم واجهات UI/UX متكاملة في Figma', en: 'Complete responsive UI/UX prototypes' },
        { ar: 'بناء مواقع تعريفية وبورتفوليوهات سريعة', en: 'Fast modern marketing and portfolio sites' },
        { ar: 'تصميم وتجهيز متاجر إلكترونية متكاملة', en: 'Full e-commerce storefronts and checkout flows' },
        { ar: 'تحسين الأداء والتجربة على الجوال واللغتين', en: 'Mobile-first RTL/LTR layout and performance' },
      ],
      timeline: { ar: '3 إلى 5 أسابيع', en: '3–5 weeks' },
      idealFor: {
        ar: 'الشركات والمتاجر الباحثة عن واجهة رقمية موثوقة',
        en: 'Businesses needing a flagship web presence',
      },
    },
  ],
  projects: [
    {
      id: 'prj-branding-aura',
      categoryKey: 'branding',
      title: {
        ar: 'نظام الهوية البصرية لمجموعة أورا المعمارية',
        en: 'Aura Architectural Group Brand Identity',
      },
      client: { ar: 'مجموعة أورا المعمارية', en: 'Aura Architectural Group' },
      year: '2026',
      role: {
        ar: 'تصميم الشعار · دليل الهوية · المطبوعات',
        en: 'Logo Design · Brand Guidelines · Print',
      },
      coverUrl: '/src/assets/images/project_branding_1797714165419.jpg',
      gallery: [
        {
          id: 'gal-1',
          url: '/src/assets/images/project_branding_1797714165419.jpg',
          caption: {
            ar: 'بطاقات الأعمال ودليل الهوية البصرية المطبوع على ورق فاخر',
            en: 'Embossed business cards and printed brand guideline manual',
          },
        },
        {
          id: 'gal-2',
          url: '/src/assets/images/project_signage_1797714168851.jpg',
          caption: {
            ar: 'تطبيق الهوية البصرية على الواجهة المعمارية',
            en: 'Identity system extended into architectural signage',
          },
        },
      ],
      summary: {
        ar: 'إعادة صياغة الهوية البصرية لمجموعة هندسية معمارية لتجمع بين الرصانة الهندسية واللمسة المعاصرة بلون كوبالت واضح.',
        en: 'A refined visual identity overhaul for an architectural practice, uniting classic geometric authority with crisp cobalt accent discipline.',
      },
      challenge: {
        ar: 'كانت الشركة تمتلك سجل أعمال قوي في القطاع المعماري، لكن هويتها القديمة كانت مزدحمة وتفتقر إلى الاتساق بين العروض التقديمية والمطبوعات الرسمية.',
        en: 'The firm had a strong architectural track record, yet its legacy identity felt fragmented across proposals, stationery, and client presentations.',
      },
      solution: {
        ar: 'بناء مونوغرام هندسي واضح مستوحى من خطوط الأعمدة المعمارية، مع لوحة ألوان محدودة (أسود مطفي، حجر رمادي، أزرق كوبالت) ودليل هوية مرن يغطي الطباعة والرقمية.',
        en: 'Developed an architectural monogram paired with a restrained palette of matte black, limestone gray, and cobalt blue, documented in a practical brand manual.',
      },
      result: {
        ar: 'ارتفاع ملحوظ في تفاعل العملاء المؤسسيين خلال الربع الأول وتوحيد كافة المراسلات والمطبوعات في قالب واحد قابل للتوسع.',
        en: 'Unified 100% of client proposals and print assets, lifting inbound enterprise inquiry rates in the first quarter post-launch.',
      },
      tools: ['Adobe Illustrator', 'InDesign', 'Figma', 'Photoshop'],
      projectUrl: 'https://example.com/case/aura',
      videoUrl: '',
      showVideoPreview: false,
      showProjectLink: true,
      featured: true,
    },
    {
      id: 'prj-packaging-velvet',
      categoryKey: 'packaging',
      title: {
        ar: 'خط تغليف وعلب محمصة فيلفيت كرو المختصة',
        en: 'Velvet Crow Roasters Packaging Line',
      },
      client: { ar: 'محمصة فيلفيت كرو', en: 'Velvet Crow Roasters' },
      year: '2026',
      role: {
        ar: 'تصميم العلب · الليبل · التجهيز للطباعة',
        en: 'Box Structure · Labels · Press Prep',
      },
      coverUrl: '/src/assets/images/project_packaging_1797714166496.jpg',
      gallery: [
        {
          id: 'gal-pkg-1',
          url: '/src/assets/images/project_packaging_1797714166496.jpg',
          caption: {
            ar: 'مجموعة العلب الصلبة وأكياس البن وعبوة القهوة الباردة',
            en: 'Rigid gift box, kraft bean pouch, and cold brew concentrate bottle',
          },
        },
        {
          id: 'gal-pkg-2',
          url: '/src/assets/images/project_branding_1797714165419.jpg',
          caption: {
            ar: 'مقارنة المواد وتطبيق الشعار الذهبي والبارز',
            en: 'Material finish exploration and foil stamping proof',
          },
        },
      ],
      summary: {
        ar: 'تصميم نظام تغليف متكامل يضم علب الهدايا الصلبة وأكياس حبوب القهوة وملصقات زجاجات الكولد برو بمظهر فاخر هادئ.',
        en: 'An artisan packaging system spanning matte rigid gift boxes, single-origin kraft pouches, and glass cold-brew concentrate labels.',
      },
      challenge: {
        ar: 'تحتاج المحمصة لتمييز كل محصول بوضوح على الرفوف مع الحفاظ على شخصية موحدة تقلل تكاليف الطباعة لخطوط الإنتاج الصغيرة.',
        en: 'The roastery needed quick origin recognition on retail shelves while keeping modular print costs viable for small seasonal batches.',
      },
      solution: {
        ar: 'ابتكار نظام ملصقات أمامية موحد يُطبع على ورق كرافت مع ختم حراري ثابت على العبوة الأساسية، مما يسهّل التبديل بين المحاصيل الجديدة خلال أيام.',
        en: 'Engineered a modular front-label system paired with standardized foil-stamped rigid boxes and pouches, enabling rapid SKU updates.',
      },
      result: {
        ar: 'زيادة مبيعات أطقم الهدايا بنسبة 42% في الموسم الأول وتقليص تكلفة تجهيز العبوات الجديدة بنسبة 28%.',
        en: 'Gift-box orders grew 42% during launch season while per-SKU print setup costs dropped by 28%.',
      },
      tools: ['Adobe Illustrator', 'Dimension', 'Photoshop', 'Prepress CMYK'],
      projectUrl: 'https://example.com/case/velvet-crow',
      videoUrl: '',
      showVideoPreview: false,
      showProjectLink: true,
      featured: true,
    },
    {
      id: 'prj-signage-concept',
      categoryKey: 'signage',
      title: {
        ar: 'اللوحات الدعائية وواجهة كونسبت ستور بلازا',
        en: 'Concept Store Plaza Signage & Campaign',
      },
      client: { ar: 'كونسبت ستور بلازا', en: 'Concept Store Plaza' },
      year: '2025',
      role: {
        ar: 'واجهات المحلات · البنرات الخارجية · الإعلانات الطرقية',
        en: 'Facade Signage · Billboards · Wayfinding',
      },
      coverUrl: '/src/assets/images/project_signage_1797714168851.jpg',
      gallery: [
        {
          id: 'gal-sig-1',
          url: '/src/assets/images/project_signage_1797714168851.jpg',
          caption: {
            ar: 'لوحة الواجهة السوداء المطفي والبنر العمودي لإطلاق الموسم',
            en: 'Matte black aluminum blade sign and vertical plaza launch banner',
          },
        },
      ],
      summary: {
        ar: 'نظام لوحات معمارية خارجية وبنرات موسمية مصممة لسهولة القراءة السريعة من مسافات بعيدة وفي مختلف ظروف الإضاءة.',
        en: 'Architectural storefront signage and seasonal plaza billboards crafted for crisp legibility at pedestrian and roadway distances.',
      },
      challenge: {
        ar: 'موقع المتجر في ساحة مفتوحة مزدحمة بصرياً، مما تطلب لوحات بارزة تحترم الطابع المعماري للمبنى وتبرز الرسالة بوضوح.',
        en: 'Situated in a busy urban plaza, the storefront needed commanding visual presence without clashing with the concrete architecture.',
      },
      solution: {
        ar: 'استخدام لوحة ألمنيوم سوداء مطفية بتباين أبيض نقي للعلامة الدائمة، وبنر عمودي بتكوين هندسي بسيط يتغير كل موسم.',
        en: 'Paired a permanent matte-black aluminum lightbox with a high-contrast typographic vertical banner system for effortless seasonal swaps.',
      },
      result: {
        ar: 'ارتفاع حركة الدخول للمتجر بنسبة 31% خلال حملة إطلاق الخريف مقارنة بالموسم السابق.',
        en: 'Storefront foot traffic rose 31% during the autumn launch campaign compared with the prior season.',
      },
      tools: ['Adobe Illustrator', 'InDesign', 'AutoCAD Scale', 'Photoshop'],
      projectUrl: 'https://example.com/case/concept-signage',
      videoUrl: '',
      showVideoPreview: false,
      showProjectLink: true,
      featured: false,
    },
    {
      id: 'prj-social-axiom',
      categoryKey: 'social',
      title: {
        ar: 'حملة التواصل الاجتماعي وبوسترات أكسيوم ديزاين',
        en: 'Axiom Design Social System & Posters',
      },
      client: { ar: 'أكسيوم ديزاين', en: 'Axiom Design' },
      year: '2026',
      role: {
        ar: 'تصميم البوسترات · تقويم المحتوى · إدارة الهوية الرقمية',
        en: 'Campaign Posters · Content Grid · Direction',
      },
      coverUrl: '/src/assets/images/project_social_1797714168208.jpg',
      gallery: [
        {
          id: 'gal-soc-1',
          url: '/src/assets/images/project_social_1797714168208.jpg',
          caption: {
            ar: 'تناسق شبكة المنشورات على الجوال والجهاز اللوحي',
            en: 'Cohesive grid system displayed across mobile and tablet feeds',
          },
        },
      ],
      summary: {
        ar: 'بناء شبكة منشورات مترابطة وسلسلة بوسترات هندسية مع تقويم محتوى ربع سنوي يمنح الحساب هوية فورية عند التمرير.',
        en: 'A modular social media poster library and quarterly content grid giving Axiom Design unmistakable recognition in the feed.',
      },
      challenge: {
        ar: 'كان الحساب ينشر تصاميم متفرقة بدون رابط بصري واضح، مما أضعف معدل الحفظ والمشاركة في المنشورات التعليمية.',
        en: 'Previous posts lacked a unifying grid rhythm, making the account easy to scroll past despite strong underlying insights.',
      },
      solution: {
        ar: 'تطوير 18 قالباً متكاملاً بأشكال هندسية جريئة وتباين الأزرق الكوبالت مع الرمادي والأبيض لتسريع إنتاج المحتوى الأسبوعي.',
        en: 'Created 18 modular Figma templates built around bold geometric crops and disciplined cobalt accents for rapid weekly publishing.',
      },
      result: {
        ar: 'مضاعفة معدل الوصول العضوي 2.4 مرة خلال 90 يوماً وزيادة التفاعل على منشورات الكاروسيل.',
        en: 'Organic reach grew 2.4x within 90 days alongside a sharp increase in carousel saves and inquiries.',
      },
      tools: ['Figma', 'Adobe Photoshop', 'Illustrator', 'Content Calendar'],
      projectUrl: 'https://example.com/case/axiom-social',
      videoUrl: '',
      showVideoPreview: false,
      showProjectLink: true,
      featured: false,
    },
    {
      id: 'prj-video-kinetic',
      categoryKey: 'video',
      title: {
        ar: 'الفيلم الإعلاني وموشن جرافيك كينتيك فورم',
        en: 'Kinetic Form Commercial Film & Motion',
      },
      client: { ar: 'كينتيك فورم', en: 'Kinetic Form' },
      year: '2026',
      role: {
        ar: 'المونتاج · تدريج الألوان · الموشن جرافيك · الريلز',
        en: 'Editing · Color Grading · Motion · Reels',
      },
      coverUrl: '/src/assets/images/project_video_1797714166656.jpg',
      videoPosterUrl: '/src/assets/images/project_video_1797714166656.jpg',
      gallery: [
        {
          id: 'gal-vid-1',
          url: '/src/assets/images/project_video_1797714166656.jpg',
          caption: {
            ar: 'جلسة تدريج الألوان ومراجعة المشاهد الإعلانية داخل الاستوديو',
            en: 'Color-grading suite review for the hero commercial sequence',
          },
        },
      ],
      summary: {
        ar: 'إخراج ومونتاج فيلم إطلاق سينمائي مدته 60 ثانية مع حزمة ريلز قصيرة سريعة الإيقاع لإطلاق منتج هندسي جديد.',
        en: 'A 60-second commercial launch film and vertical reel cutdowns featuring crisp lighting rhythm, motion overlays, and studio color grading.',
      },
      challenge: {
        ar: 'توضيح دقة خامات المنتج وحركته الميكانيكية في ثوانٍ معدودة دون اللجوء لشرح نصي طويل.',
        en: 'Conveying the precision finish and motion of an architectural product within the first three seconds of playback.',
      },
      solution: {
        ar: 'الاعتماد على إضاءة حادة متباينة، انتقالات صوتية متزامنة، وتصحيح ألوان داكن يبرز الخطوط المعدنية بدقة.',
        en: 'Structured high-contrast rim-lit shots paired with synchronized sound design and a calibrated monochrome-leaning color grade.',
      },
      result: {
        ar: 'تجاوز الفيلم 480 ألف مشاهدة عبر الحملات الإعلانية بمعدل إكمال مشاهدة بلغ 68%.',
        en: 'Passed 480K campaign views with a 68% completion rate across launch reels and landing-page embeds.',
      },
      tools: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Audition'],
      projectUrl: 'https://example.com/case/kinetic-film',
      videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      showVideoPreview: true,
      showProjectLink: true,
      featured: true,
    },
    {
      id: 'prj-web-architectura',
      categoryKey: 'web',
      title: {
        ar: 'متجر أركتكتشورا الإلكتروني للأثاث المعاصر',
        en: 'Architectura E-Commerce Storefront',
      },
      client: { ar: 'أركتكتشورا', en: 'Architectura' },
      year: '2026',
      role: {
        ar: 'تجربة المستخدم UI/UX · تطوير المتجر · الأداء',
        en: 'UI/UX Design · Storefront Build · Performance',
      },
      coverUrl: '/src/assets/images/project_web_1797714169812.jpg',
      gallery: [
        {
          id: 'gal-web-1',
          url: '/src/assets/images/project_web_1797714169812.jpg',
          caption: {
            ar: 'واجهة المتجر الرئيسية مع عرض المنتجات الفاخر ومساحات بيضاء واسعة',
            en: 'Flagship storefront layout highlighting sculptural furniture collections',
          },
        },
      ],
      summary: {
        ar: 'تصميم وبناء متجر إلكتروني متكامل لبيع قطع الأثاث المعاصر بواجهة سريعة، تصنيف واضح، وتجربة شراء سلسة على الجوال.',
        en: 'End-to-end UX/UI and storefront implementation for a contemporary furniture label focused on whitespace, photography, and fast checkout.',
      },
      challenge: {
        ar: 'ارتفاع معدل مغادرة السلة في المتجر القديم بسبب بطء الصفحات وصعوبة تصفية المقاسات والخامات على الهاتف.',
        en: 'High mobile cart drop-off caused by cluttered product pages, slow imagery, and confusing finish filters.',
      },
      solution: {
        ar: 'إعادة تصميم رحلة التسوق بالكامل لتعتمد على شبكة بصرية نظيفة، مقارنة واضحة للمنتجات، وخطوتين فقط لإتمام الطلب.',
        en: 'Rebuilt the catalog architecture around uncluttered product photography, instant filtering, and a streamlined two-step checkout.',
      },
      result: {
        ar: 'ارتفاع معدل التحويل بنسبة 37% وتقليص زمن تحميل الصفحة الأولى إلى أقل من 1.4 ثانية.',
        en: 'Conversion rate improved by 37% while initial page load dropped below 1.4 seconds on mobile.',
      },
      tools: ['Figma', 'React', 'Tailwind CSS', 'TypeScript'],
      projectUrl: 'https://example.com/case/architectura',
      videoUrl: '',
      showVideoPreview: false,
      showProjectLink: true,
      featured: true,
    },
  ],
  process: [
    {
      id: 'proc-1',
      number: '01',
      title: {
        ar: 'فهم المتطلبات',
        en: 'Discovery & Brief',
      },
      description: {
        ar: 'نبدأ بجلسة سريعة لتحديد أهداف المشروع، الجمهور المستهدف، النطاق، والجدول الزمني بدقة قبل البدء في التصميم.',
        en: 'We align on objectives, audience, deliverables, references, and schedule so every creative choice solves a real business goal.',
      },
      deliverable: {
        ar: 'ملخص مشروع وخطة تنفيذ واضحة',
        en: 'Project scope & direction board',
      },
    },
    {
      id: 'proc-2',
      number: '02',
      title: {
        ar: 'التصميم والتنفيذ',
        en: 'Design & Production',
      },
      description: {
        ar: 'أحوّل الأفكار إلى اتجاهات بصرية متكاملة وتطبيقات عملية — سواء كانت شعارات، عبوات، لوحات، فيديو، أو موقع ويب.',
        en: 'Concepts become crisp visual systems and production-ready outputs — across identity, packaging, signage, film, or web.',
      },
      deliverable: {
        ar: 'نماذج تفاعلية ومخرجات قابلة للمراجعة',
        en: 'Structured concepts & prototypes',
      },
    },
    {
      id: 'proc-3',
      number: '03',
      title: {
        ar: 'المراجعة والتسليم',
        en: 'Review & Handover',
      },
      description: {
        ar: 'نُجري التعديلات المتفق عليها بدقة، ثم أسلّم جميع الملفات المصدرية والجاهزة للطباعة أو النشر منظمة بالكامل.',
        en: 'We refine the chosen direction together and deliver fully organized source, print-ready, or live digital files.',
      },
      deliverable: {
        ar: 'ملفات نهائية منظمة ودعم بعد التسليم',
        en: 'Final source & print/web assets',
      },
    },
  ],
  contact: {
    headline: {
      ar: 'لنبدأ مشروعك القادم معاً.',
      en: 'Let’s build your next project.',
    },
    subtitle: {
      ar: 'أرسل نبذة سريعة عن احتياجك واختر الخدمة المطلوبة، وسأعود إليك بتصور مبدئي وتقدير واضح للوقت والتكلفة.',
      en: 'Share a brief overview and select the discipline you need — I’ll respond with a tailored approach, timeline, and estimate.',
    },
    email: 'makrag1010@gmail.com',
    whatsapp: '966500000000',
    phoneDisplay: '+966 50 000 0000',
    whatsappButtonLabel: {
      ar: 'تواصل مباشرة عبر واتساب',
      en: 'Chat Directly on WhatsApp',
    },
    whatsappMessage: {
      ar: 'مرحباً Makrageh، أرغب في الاستفسار عن مشروع تصميم.',
      en: 'Hello Makrageh, I would like to discuss a design project.',
    },
    availability: {
      ar: 'متاح حالياً لحجز مشاريع الربع القادم · الرد خلال 24 ساعة',
      en: 'Currently booking Q1 projects · Replies within 24 hours',
    },
    socialLinks: [
      { id: 'soc-ig', platform: 'Instagram', url: 'https://instagram.com/' },
      { id: 'soc-be', platform: 'Behance', url: 'https://behance.net/' },
      { id: 'soc-li', platform: 'LinkedIn', url: 'https://linkedin.com/' },
      { id: 'soc-x', platform: 'X', url: 'https://x.com/' },
    ],
  },
  security: {
    passcodeEnabled: false,
    passcodeHash: DEFAULT_PASSCODE_HASH,
  },
};
