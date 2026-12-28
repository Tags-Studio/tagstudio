export interface CaseStudy {
  client: string
  problem: string
  solution: string
  results: string
}

export interface ProjectItem {
  id: number
  title: string
  description: string
  imageUrl: string
  category: "الهوية البصرية" | "تصميمات السوشيال ميديا" | "تصاميم المطبوعات" | "فيديو موشن جرافيك" | "تغليف" | "لوحات 3D"
  caseStudy?: CaseStudy
  externalLink?: string
}

export const serviceSlugToCategory: Record<string, string> = {
  "visual-identity": "الهوية البصرية",
  "social-media-design": "تصميمات السوشيال ميديا",
  "print-design": "تصاميم المطبوعات",
  "motion-graphics": "فيديو موشن جرافيك",
  "company-profile-design": "تصاميم المطبوعات",
  "packaging-design": "تغليف",
  "3d-signboards": "لوحات 3D",
}

export const categoryToServiceSlug: Record<string, string> = {
  "الهوية البصرية": "visual-identity",
  "تصميمات السوشيال ميديا": "social-media-design",
  "تصاميم المطبوعات": "print-design",
  "فيديو موشن جرافيك": "motion-graphics",
  "تغليف": "packaging-design",
  "لوحات 3D": "3d-signboards",
}

export const projects: ProjectItem[] = [
  {
    id: 61,
    title: "لوحات 3D مدرسة الشيخ عبدالرحمن بن عبداللطيف الموسى",
    description: "تصميم وتنفيذ لوحات الحروف البارزة 3D والواجهات المعمارية لمدرسة تحفيظ القرآن الكريم بالأحساء (الواجهة الأمامية 5×1.5م والخلفية 10×1.2م).",
    imageUrl: "/images/cladding/al-mousa-school/thumbnail-signboard.webp",
    category: "لوحات 3D",
    caseStudy: {
      client: "مدرسة الشيخ عبدالرحمن بن عبداللطيف الموسى لتحفيظ القرآن الكريم (تعليم الأحساء)",
      problem: "الحاجة إلى تنفيذ واجهات ولوحات حروف بارزة 3D ذات متانة هندسية عالية ومقاسات دقيقة (5×1.5م للأمامية و10×1.2م للخلفية) ومظهر وقور يليق بصرح تعليمي قرآني رائد.",
      solution: "تصميم وتركيب ألواح كلادينج معمارية متناسقة مع حجر الواجهة مع حروف إستانلس ستيل 3D مطلية بالتيتانيوم الذهبي وإضاءة خلفية دافئة.",
      results: "واجهة معمارية صرحية تجمع بين الفخامة والوضوح النهاري والليلي وتحمل كامل للظروف المناخية في المنطقة الشرقية."
    },
  },
  {
    id: 19,
    title: "هوية زعتر و سمسم",
    description: "تصميم هوية بصرية متكاملة لمطعم زعتر و سمسم، تشمل الشعار، الألوان، التعبئة، والزي الرسمي.",
    imageUrl: "/images/zaatar-identity-portfolio3.webp",
    category: "الهوية البصرية",
    caseStudy: {
      client: "مطعم زعتر وسمسم (القاهرة والرياض)",
      problem: "الهوية القديمة للمطعم كانت تفتقر إلى التناغم والتفرد البصري، وصعوبة تطبيقها على مواد التعبئة والتغليف الصديقة للبيئة.",
      solution: "تصميم شعار جديد مبتكر يدمج بين حبتي السمسم وورقة الزعتر، وتطوير لوحة ألوان دافئة مستوحاة من ريف الشرق الأوسط مع أنماط خطوط فريدة تلائم الباكجينج والمطبوعات الورقية.",
      results: "توحيد الحضور البصري للمطعم عبر فروعه، وزيادة ثقة وسعادة العملاء بالعبوات الجديدة، وتحقيق زيادة ملحوظة في نسبة مشاركة تصاميم التغليف على منصات التواصل الاجتماعي."
    },
  },
  {
    id: 20,
    title: "هوية جمعية التنمية الزراعية",
    description: "تطوير هوية بصرية لجمعية التنمية الزراعية، مع التركيز على الاستدامة والطبيعة.",
    imageUrl: "/images/agricultural-development-association.avif",
    category: "الهوية البصرية",
    caseStudy: {
      client: "جمعية التنمية الزراعية بالأحساء (المملكة العربية السعودية)",
      problem: "كانت الجمعية تبحث عن هوية بصرية تجمع بين الطابع المؤسسي الرسمي وبين الطبيعة الزراعية لمنطقة الأحساء الغنية بالنخيل والخيرات.",
      solution: "ابتكار شعار مستلهم من سعف النخيل وتقسيمات الحقول، وتطوير هوية بصرية بألوان ترابية ودرجات أخضر تعبر عن النمو والازدهار مع كتابة كوفية هندسية رصينة للخطاب الرسمي.",
      results: "نالت الهوية استحسان الهيئات الحكومية والجمهور بالأحساء، وعززت المظهر المؤسسي للجمعية في المعارض والملتقيات الزراعية الإقليمية."
    },
  },
  {
    id: 21,
    title: "هوية برجر راجي",
    description: "تصميم هوية بصرية شاملة لعلامة برجر راجي.",
    imageUrl: "/images/ragy-identity-portfolio.webp",
    category: "الهوية البصرية",
    caseStudy: {
      client: "مطعم برجر راجي (الرياض)",
      problem: "المنافسة الشديدة في قطاع مطاعم البرجر في الرياض تتطلب هوية بصرية مليئة بالطاقة والحيوية لتجذب فئة الشباب بشكل فوري.",
      solution: "تصميم هوية بصرية ممتعة ومليئة بالنشاط باستخدام لوحة ألوان دافئة (أحمر، برتقالي، أصفر) تعزز الشهية، وتصميم علب وأكواب التوصيل برسومات كرتونية تفاعلية مخصصة.",
      results: "نجاح باهر في جذب الزبائن من النظرة الأولى، وتزايد كبير في طلبات التوصيل بفضل المظهر المميز لأكياس وعلب المطعم في الشوارع."
    },
  },
  {
    id: 22,
    title: "هوية ساكن للإسكان المؤسسي",
    description: "تصميم هوية بصرية فاخرة لمجمع ساكن السكني في الجبيل، مع لوحة ألوان ترابية متناسقة وتطبيقات للشركات والفلل المفروشة.",
    imageUrl: "/images/saken-identity-showcase-thumbnail.webp",
    category: "الهوية البصرية",
    caseStudy: {
      client: "مجمع ساكن السكني (الجبيل الصناعية)",
      problem: "الحاجة إلى هوية بصرية متميزة تعكس الفخامة والسكينة لمجمع إسكان مؤسسي يستهدف كبرى الشركات الصناعية والكوادر التنفيذية.",
      solution: "ابتكار نظام بصري راقٍ مستوحى من الخطوط المعمارية الحديثة مع لوحة ألوان ترابية فاخرة (درجات البيج، الرملي، البني العميق) وتطبيقات موحدة للوحات والبروفايلات.",
      results: "ترسيخ مكانة ساكن كخيار أول لإسكان الشركات في الجبيل مع تعزيز ثقة المستأجرين والشركاء المؤسسيين."
    },
  },
  {
    id: 24,
    title: "الفريج للأسماك",
    description: "تصميم بروشور أو كتيب، ربما لعلامة تجارية فاخرة أو عقارية.",
    imageUrl: "/images/print-design-1.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 25,
    title: "الأمين للتمور - علبة سينابون رولز",
    description: "تصميم عبوة وتغليف كرتوني مبتكر لسينابون رولز بالتمر والقرفة لمصنع الأمين للتمور.",
    imageUrl: "/images/print-design-2.avif",
    category: "تغليف",
  },
  {
    id: 26,
    title: "الأمين للتمور",
    description: "تصميم بطاقة عمل بأسلوب عصري وبسيط لمصنع الأمين للتمور.",
    imageUrl: "/images/print-design-3.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 27,
    title: "الأمين للتمور - خليط كوكيز التمر",
    description: "تصميم عبوة كرتونية فاخرة لمنتج خليط كوكيز التمر العضوي لمصنع الأمين للتمور.",
    imageUrl: "/images/print-design-4.avif",
    category: "تغليف",
  },
  {
    id: 28,
    title: "الأكاديمية المالية — صفحات داخلية",
    description: "تنسيق النصوص والعناوين والرسوم في صفحات متقابلة.",
    imageUrl: "/images/print-design-5.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 29,
    title: "السهلي",
    description: "تصميم بروشور أو نشرة إعلانية، قد يكون لحدث أو منتج.",
    imageUrl: "/images/print-design-6.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 30,
    title: "الامتياز التجاري",
    description: "تصميم غلاف كتاب أو منشور، يركز على الطباعة والصور.",
    imageUrl: "/images/print-design-7.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 31,
    title: "وزارة السياحة",
    description: "تصميم ملصق أو إعلان كبير الحجم، ربما لحدث ثقافي أو إطلاق منتج.",
    imageUrl: "/images/print-design-8.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 32,
    title: "إنجلش زون — لوحة تعريفية",
    description: "تنسيق عنوان الدورة والصورة وبيانات التواصل في مساحة رأسية.",
    imageUrl: "/images/print-design-9.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 33,
    title: "إنجلش زون — إعلان دورات اللغة",
    description: "توزيع عنوان الدورة وتفاصيل التسجيل ضمن إعلان مطبوع.",
    imageUrl: "/images/print-design-10.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 34,
    title: "كتيب جمعية الفيصلية",
    description: "نموذج لتوزيع الصور والعناوين والنصوص على صفحتين متقابلتين.",
    imageUrl: "/images/print-design-11.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 35,
    title: "روابي الخليج — غلاف مطبوع",
    description: "توظيف الصورة والعنوان العربي على غلاف مطبوع.",
    imageUrl: "/images/print-design-12.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 36,
    title: "بروفايل لمكتب محاماه آل زرعه",
    description: "تصميم بروشور أو كتيب، يظهر فيه تخطيط متعدد الصفحات ومعلومات منظمة.",
    imageUrl: "/images/print-design-13.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 37,
    title: "الأكاديمية المالية — عرض تقديمي",
    description: "تنظيم العناوين والنقاط الرئيسية ضمن شرائح العرض.",
    imageUrl: "/images/print-design-14.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 38,
    title: "الأكاديمية المالية - مطبوعات المستثمرين",
    description: "تصميم مطبوعات وبروشور تعريفي لمشروع تعزيز وتطوير قدرات المستثمرين للأكاديمية المالية.",
    imageUrl: "/images/print-design-15.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 39,
    title: "كارت شخصي AMP CONNECT",
    description: "تصميم بطاقات عمل وهوية شخصية لعلامة AMP CONNECT بألوان وتنسيق عصري.",
    imageUrl: "/images/print-design-16.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 40,
    title: "كارت شخصي لشركة أبعاد",
    description: "تصميم بطاقة عمل ومستندات رسمية لشركة أبعاد الاستثمارية بتشطيبات راقية.",
    imageUrl: "/images/print-design-17.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 41,
    title: "الفريج للأسماك - بطاقات ترويجية",
    description: "تصميم بطاقات وكروت ترويجية لمتجر الفريج للأسماك والروبيان.",
    imageUrl: "/images/print-design-1.avif",
    category: "تصاميم المطبوعات",
  },
  {
    id: 42,
    title: "الأمين للتمور - علبة تمور محشوة بالمكسرات",
    description: "تصميم عبوة هدايا كرتونية هندسية فريدة للتمور الفاخرة المحشوة بالمكسرات للأمين للتمور.",
    imageUrl: "/images/print-design-19.avif",
    category: "تغليف",
  },
  {
    id: 43,
    title: "الأمين للتمور - علبة سناك التمر والصقعي",
    description: "تصميم علبة كرتونية راقية بلون زيتي وذهبي لسناك التمر والصقعي الفاخر للأمين للتمور.",
    imageUrl: "/images/print-design-20.avif",
    category: "تغليف",
  },
  {
    id: 44,
    title: "مصنع الأمين للتمور - علبة تمور مستطيلة فاخرة",
    description: "تصميم علبة هدايا مستطيلة فاخرة لتمور محشوة بالمكسرات لمصنع الأمين للتمور.",
    imageUrl: "/images/print-design-21.avif",
    category: "تغليف",
  },
  {
    id: 45,
    title: "الامتياز التجاري",
    description: "تصميم منشور لوسائل التواصل الاجتماعي لمطعم زعتر و سمسم.",
    imageUrl: "/images/social-media-zaatar-1.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 46,
    title: "الامتياز التجاري",
    description: "تصميم إعلان وجبة جديدة لمطعم زعتر و سمسم.",
    imageUrl: "/images/social-media-zaatar-2.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 47,
    title: "divehood",
    description: "تصميم عرض خاص لمطعم زعتر و سمسم.",
    imageUrl: "/images/social-media-zaatar-3.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 48,
    title: "divehood",
    description: "تصميم إعلان لبرجر جديد لعلامة برجر راجي.",
    imageUrl: "/images/social-media-ragy-1.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 49,
    title: "divehood",
    description: "تصميم منشور تفاعلي لعلامة برجر راجي.",
    imageUrl: "/images/social-media-ragy-2.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 50,
    title: "جمعية التنمية الأهلية بالقارة",
    description: "تصميم حملة تسويقية لعلامة برجر راجي.",
    imageUrl: "/images/social-media-ragy-3.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 51,
    title: "دايف هود",
    description: "تصميم منشور لمنتج جديد لعلامة الواحة.",
    imageUrl: "/images/social-media-alwaha-1.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 52,
    title: "Bateel Diver",
    description: "تصميم إعلان لموسم جديد لعلامة الواحة.",
    imageUrl: "/images/social-media-alwaha-2.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 53,
    title: "جدارة",
    description: "تصميم منشور توعوي لعلامة الواحة.",
    imageUrl: "/images/social-media-alwaha-3.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 54,
    title: "إنجلش زون — إعلان دورة",
    description: "إعلان رقمي يجمع تفاصيل العرض ووسيلة التواصل.",
    imageUrl: "/images/social-media-almasaa-1.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 55,
    title: "الامتياز التجاري",
    description: "تصميم إعلان لحدث قادم لعلامة المساء.",
    imageUrl: "/images/social-media-almasaa-2.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 56,
    title: "الامتياز التجاري",
    description: "تصميم منشور تفاعلي لعلامة المساء.",
    imageUrl: "/images/social-media-almasaa-3.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 57,
    title: "الامتياز التجاري",
    description: "تصميم منشور ديني لعلامة النور.",
    imageUrl: "/images/social-media-alnour-1.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 58,
    title: "إنجلش زون — دورة قدرات",
    description: "إبراز اسم الدورة والتكلفة ووسائل التسجيل.",
    imageUrl: "/images/social-media-alnour-2.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 59,
    title: "إنجلش زون — عرض دورات القدرات",
    description: "مقارنة خيارات الدورة وأسعارها في منشور واحد.",
    imageUrl: "/images/social-media-alfajr-1.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 60,
    title: "إنجلش زون — إعلان تعليمي",
    description: "عرض معلومات التسجيل والسعر على تصميم مخصص للمنصات الاجتماعية.",
    imageUrl: "/images/social-media-alfajr-2.avif",
    category: "تصميمات السوشيال ميديا",
  },
  {
    id: 23,
    title: "فيديو موشن جرافيك - VOKO ERP",
    description: "فيديو موشن جرافيك احترافي لنظام VOKO ERP، يعرض بيئة العمل الحديثة والتقنيات المتطورة.",
    imageUrl: "/images/voko-erp-motion-graphic-thumbnail.jpg",
    category: "فيديو موشن جرافيك",
    externalLink: "https://youtu.be/PlwOtO7kPuM",
  },
]

export function getProjectsByCategory(categoryName: string): ProjectItem[] {
  if (categoryName === "الكل") return projects
  return projects.filter((item) => item.category === categoryName)
}

// Select reviewed items only. A missing match must never expose the entire catalogue.
const examples: Record<string, number[]> = {
  "restaurant-branding": [19, 21],
  "branding-agency-saudi": [20, 22, 21],
  "dates-packaging-design": [44, 43, 42, 27, 25],
  "product-catalog-design": [28, 34, 38],
  "annual-reports-design": [34, 28, 37],
  "language-centers-branding": [32, 33, 54],
  "qudrat-tahsili-branding": [58, 59, 60],
  "quran-centers-branding": [61],
}

export const relatedFormats: Record<string, string> = {
  "annual-reports-design": "نماذج مرتبطة بالتقارير من الكتيبات والعروض",
  "product-catalog-design": "أمثلة على تنسيق الصفحات والمطبوعات",
  "language-centers-branding": "نماذج إعلانات لمركز لغات",
  "qudrat-tahsili-branding": "نماذج إعلانات دورات القدرات",
  "quran-centers-branding": "تطبيق الهوية على واجهة مدرسة تحفيظ",
}

export function getProjectsByServiceSlug(slug: string): ProjectItem[] {
  const ids = examples[slug]
  if (ids) return ids.flatMap(id => projects.filter(project => project.id === id))
  const category = serviceSlugToCategory[slug]
  return category ? projects.filter(item => item.category === category) : []
}
