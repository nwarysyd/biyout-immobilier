export interface BlogPost {
  id: string;
  titleAr: string;
  titleFr: string;
  excerptAr: string;
  excerptFr: string;
  category: string;
  categoryAr: string;
  categoryFr: string;
  date: string;
  readTime: number;
  image: string;
}

export const sampleBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    titleAr: 'دليل شراء الشقة الأولى في الجزائر: كل ما تحتاج معرفته',
    titleFr: 'Guide d\'achat de son premier appartement en Algerie : tout ce que vous devez savoir',
    excerptAr: 'شراء أول شقة هو قرار مهم يتطلب تخطيطاً جيداً ومعرفة بالإجراءات القانونية والمالية. في هذا الدليل الشامل، نشرح لك الخطوات الأساسية من التوفير إلى استلام المفاتيح، مع نصائح عملية لتجنب الأخطاء الشائعة.',
    excerptFr: 'L\'achat de son premier appartement est une decision importante qui necessite une bonne planification et une connaissance des procedures juridiques et financieres. Dans ce guide complet, nous vous expliquons les etapes essentielles de l\'epargne a la remise des cles, avec des conseils pratiques pour eviter les erreurs courantes.',
    category: 'buying',
    categoryAr: 'دليل الشراء',
    categoryFr: 'Guide d\'achat',
    date: '2025-12-10',
    readTime: 8,
    image: '/images/blog-1.jpg',
  },
  {
    id: 'b2',
    titleAr: 'أفضل الأحياء السكنية في الجزائر العاصمة لعام 2026',
    titleFr: 'Les meilleurs quartiers residentiels a Alger pour 2026',
    excerptAr: 'نستعرض في هذا المقال أفضل الأحياء السكنية في العاصمة من حيث البنية التحتية والخدمات والقيمة العقارية. من حي الظهرة إلى باب الزوار وحي النصر، اكتشف الأحياء التي تقدم أفضل توازن بين الجودة والسعر.',
    excerptFr: 'Cet article presente les meilleurs quartiers residentiels de la capitale en termes d\'infrastructures, de services et de valeur immobiliere. D\'El Dahr a Bab Ezzouar et Hydra, decouvrez les quartiers offrant le meilleur rapport qualite-prix.',
    category: 'neighborhood',
    categoryAr: 'أحياء',
    categoryFr: 'Quartiers',
    date: '2025-12-05',
    readTime: 6,
    image: '/images/blog-2.jpg',
  },
  {
    id: 'b3',
    titleAr: 'الإيجار الموسمي في الجزائر: نصائح للمالكين والمستأجرين',
    titleFr: 'La location saisonniere en Algerie : conseils pour proprietaires et locataires',
    excerptAr: 'ازداد الطلب على الإيجارات الموسمية في الساحل الجزائري بشكل ملحوظ في السنوات الأخيرة. نقدم في هذا المقال نصائح عملية للمالكين حول التسعير والتجهيز، وللمستأجرين حول اختيار الإقامة المناسبة وتجنب المشاكل.',
    excerptFr: 'La demande de locations saisonnieres sur la cote algerienne a augmente considerablement ces dernieres annees. Cet article offre des conseils pratiques aux proprietaires sur la tarification et l\'equippement, et aux locataires sur le choix de l\'hebergement et l\'evitation des problemes.',
    category: 'rental',
    categoryAr: 'دليل الإيجار',
    categoryFr: 'Guide de location',
    date: '2025-11-28',
    readTime: 7,
    image: '/images/blog-3.jpg',
  },
  {
    id: 'b4',
    titleAr: 'ماذا تعني البيع على الخارطة في الجزائر؟',
    titleFr: 'Que signifie la vente sur plan en Algerie ?',
    excerptAr: 'البيع على الخارطة أصبح خياراً شائعاً في السوق العقاري الجزائري. نشرح في هذا المقال مفهوم البيع على الخارطة، مزاياه ومخاطره، والضمانات القانونية المتوفرة للمشتري، بالإضافة إلى نصائح لاختيار المشروع المناسب.',
    excerptFr: 'La vente sur plan est devenue une option populaire sur le marche immobilier algerien. Cet article explique le concept de la vente sur plan, ses avantages et risques, les garanties juridiques disponibles pour l\'acheteur, ainsi que des conseils pour choisir le bon projet.',
    category: 'new-projects',
    categoryAr: 'مشاريع جديدة',
    categoryFr: 'Projets neufs',
    date: '2025-11-20',
    readTime: 6,
    image: '/images/blog-4.jpg',
  },
  {
    id: 'b5',
    titleAr: 'سوق العقارات في ورقلة وتقرت: نظرة تحليلية',
    titleFr: 'Le marche immobilier a Ouargla et Touggourt : une analyse',
    excerptAr: 'شهدت ولاية ورقلة تطوراً عقارياً ملحوظاً مع الإجراءات الاقتصادية الجديدة. نحلل في هذا المقال حركة الأسعار، أكثر أنواع العقارات طلباً، والفرص الاستثمارية المتاحة في تقرت وورقلة والمناطق المجاورة.',
    excerptFr: 'La wilaya d\'Ouargla a connu un developpement immobilier notable avec les nouvelles mesures economiques. Cet article analyse l\'evolution des prix, les types de biens les plus demandes et les opportunites d\'investissement disponibles a Touggourt, Ouargla et les regions voisines.',
    category: 'market',
    categoryAr: 'تحليل السوق',
    categoryFr: 'Analyse du marche',
    date: '2025-11-15',
    readTime: 9,
    image: '/images/blog-5.jpg',
  },
  {
    id: 'b6',
    titleAr: 'الوثائق المطلوبة لمعاملة البيع العقاري في الجزائر',
    titleFr: 'Documents necessaires pour une transaction immobiliere en Algerie',
    excerptAr: 'نستعرض الوثائق القانونية والإدارية المطلوبة لإتمام عملية بيع عقار في الجزائر، بدءاً من شهادة الملكية وصولاً إلى عقد البيع النهائي. دليل عملي يساعدك على تجهيز ملفك بشكل صحيح وتجنب التأخير.',
    excerptFr: 'Nous passons en revue les documents juridiques et administratifs necessaires pour finaliser une vente immobiliere en Algerie, du titre de propriete jusqu\'a l\'acte de vente final. Un guide pratique pour preparer votre dossier correctement et eviter les retards.',
    category: 'legal',
    categoryAr: 'نصائح قانونية',
    categoryFr: 'Conseils juridiques',
    date: '2025-11-10',
    readTime: 7,
    image: '/images/blog-6.jpg',
  },
];
