export interface FAQItem {
  id: number;
  questionAr: string;
  questionFr: string;
  answerAr: string;
  answerFr: string;
  category: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 1,
    questionAr: 'كيف أبحث عن عقار على المنصة؟',
    questionFr: 'Comment rechercher un bien sur la plateforme ?',
    answerAr: 'يمكنك البحث عن عقار بعدة طرق: استخدم شريط البحث الرئيسي على الصفحة الرئيسية لكتابة اسم الولاية أو المدينة، أو استخدم الفلاتر المتقدمة لتحديد نوع العقار، نوع العملية (بيع أو إيجار)، نطاق السعر، المساحة، وعدد الغرف. يمكنك أيضاً تصفح العقارات حسب الولاية أو نوع العملية من الأقسام المخصصة لذلك.',
    answerFr: 'Vous pouvez rechercher un bien de plusieurs manieres : utilisez la barre de recherche principale sur la page d\'accueil pour taper le nom de la wilaya ou de la ville, ou utilisez les filtres avances pour specifier le type de bien, le type d\'operation (vente ou location), le budget, la surface et le nombre de pieces. Vous pouvez aussi parcourir les biens par wilaya ou par type d\'operation depuis les sections dediees.',
    category: 'search',
  },
  {
    id: 2,
    questionAr: 'كيف أضيف عقاري على المنصة؟',
    questionFr: 'Comment publier mon bien sur la plateforme ?',
    answerAr: 'انتقل إلى صفحة "أضف عقارك" واملأ النموذج بمعلومات عقارك: نوع العقار، نوع العملية، الولاية، المدينة، الحي، السعر، المساحة، والوصف. يمكنك أيضاً إرفاق صور لعقارك. بعد تقديم النموذج، سيقوم فريقنا بمراجعة الإعلان ونشره في أقرب وقت. الخدمة مجانية تماماً.',
    answerFr: 'Rendez-vous sur la page "Publier votre bien" et remplissez le formulaire avec les informations de votre bien : type, operation, wilaya, ville, quartier, prix, surface et description. Vous pouvez egalement joindre des photos de votre bien. Apres soumission, notre equipe examinera l\'annonce et la publiera dans les meilleurs delais. Le service est entierement gratuit.',
    category: 'listing',
  },
  {
    id: 3,
    questionAr: 'هل الخدمة مجانية؟',
    questionFr: 'Le service est-il gratuit ?',
    answerAr: 'نعم، نشر عقارك على المنصة مجاني تماماً. سواء كنت مالكاً يريد بيع أو تأجير عقاره، أو وكالة عقارية تبحث عن منصة للترويج لعقاراتها، يمكنك الانضمام مجاناً. نحن نهدف إلى توفير منصة متاحة للجميع تخدم السوق العقاري الجزائري.',
    answerFr: 'Oui, la publication de votre bien sur la plateforme est entierement gratuite. Que vous soyez proprietaire souhaitant vendre ou louer votre bien, ou une agence immobiliere cherchant une plateforme pour promouvoir ses biens, vous pouvez vous inscrire gratuitement. Notre objectif est de fournir une plateforme accessible a tous au service du marche immobilier algerien.',
    category: 'general',
  },
  {
    id: 4,
    questionAr: 'ما هي الولايات المغطاة من المنصة؟',
    questionFr: 'Quelles wilayas sont couvertes par la plateforme ?',
    answerAr: 'تغطي بيوت العقارية جميع الولايات الـ 58 في الجزائر. من العاصمة إلى الجنوب، ومن الساحل إلى الهضاب العليا، يمكنك البحث عن عقارات في أي ولاية. مقرنا الرئيسي في تقرت، ولاية ورقلة، لكن خدمتنا وطنية بالكامل مع شبكة من الوكالات والشركاء في مختلف المناطق.',
    answerFr: 'Biyout Immobilier couvre les 58 wilayas d\'Algerie. De la capitale jusqu\'au sud, de la cote aux hauts plateaux, vous pouvez rechercher des biens dans n\'importe quelle wilaya. Notre siege social est a Touggourt, wilaya d\'Ouargla, mais notre service est entierement national avec un reseau d\'agences et de partenaires dans differentes regions.',
    category: 'general',
  },
  {
    id: 5,
    questionAr: 'كيف أتواصل مع وكالة أو مالك عقار؟',
    questionFr: 'Comment contacter une agence ou un proprietaire ?',
    answerAr: 'عندما تجد عقاراً يناسبك، يمكنك التواصل مباشرة مع المالك أو الوكالة من خلال زر "تواصل" في صفحة تفاصيل العقار. يمكنك الاتصال هاتفياً، إرسال رسالة واتساب، أو ملء نموذج الاستفسار. فريقنا متاح أيضاً لمساعدتك في أي وقت.',
    answerFr: 'Lorsque vous trouvez un bien qui vous convient, vous pouvez contacter directement le proprietaire ou l\'agence via le bouton "Contact" sur la page de details du bien. Vous pouvez appeler, envoyer un message WhatsApp, ou remplir le formulaire de demande. Notre equipe est egalement disponible pour vous aider a tout moment.',
    category: 'contact',
  },
  {
    id: 6,
    questionAr: 'ما هي الإجراءات الإدارية المطلوبة لشراء عقار؟',
    questionFr: 'Quelles sont les procedures administratives pour acheter un bien ?',
    answerAr: 'شراء عقار في الجزائر يتطلب عدة إجراءات: عقد الزواج أو شهادة الحالة المدنية، شهادة الملكية، استخراج شهادة عدم المنازعة من المحكمة، دفع حقوق التسجيل لدى مركز الضرائب، ثم إثبات الملكية لدى المحافظة العقارية. نقدم في بيوت العقارية خدمة مرافقة إدارية شاملة نتولى فيها كل هذه الإجراءات بالنيابة عنك.',
    answerFr: 'L\'achat d\'un bien en Algerie necessite plusieurs procedures : acte de mariage ou extrait d\'etat civil, titre de propriete, extraction d\'un certificat de non-litige aupres du tribunal, paiement des droits d\'enregistrement au centre des impots, puis inscription de la propriete aupres de la conservation fonciere. Chez Biyout Immobilier, nous offrons un service d\'accompagnement administratif complet ou nous prenons en charge toutes ces procedures pour vous.',
    category: 'legal',
  },
  {
    id: 7,
    questionAr: 'كيف أحجز إقامة صيفية؟',
    questionFr: 'Comment reserver une location estivale ?',
    answerAr: 'تصفح قسم العطل الصيفية واختر الإقامة المناسبة لك. يمكنك الاتصال مباشرة بالمالك عبر واتساب أو الهاتف للاستفسار عن التوفر والأسعار والقيام بالحجز. ننصح بالحجز المبكر، خاصة للفترة من جوان إلى أوت، حيث يكون الطلب مرتفعاً على الإقامات الساحلية.',
    answerFr: 'Parcourez la section des locations estivales et choisissez l\'hebergement qui vous convient. Vous pouvez contacter directement le proprietaire par WhatsApp ou par telephone pour vous informer sur la disponibilite, les tarifs et effectuer la reservation. Nous recommandons de reserver a l\'avance, surtout pour la periode de juin a aout, ou la demande est forte sur les hebergements cotiers.',
    category: 'holiday',
  },
  {
    id: 8,
    questionAr: 'ما هو مشروع الترقية العقارية؟',
    questionFr: 'Qu\'est-ce qu\'un projet de promotion immobiliere ?',
    answerAr: 'مشاريع الترقية العقارية هي برامج سكنية جديدة يقوم بها مطورون عقاريون مرخصون. تشمل شققاً سكنية وفلل ومجمعات سكنية جديدة تباع غالباً على الخارطة أو قبل الانتهاء من البناء. البيع على الخارطة يتيح للمشترين الحصول على أسعار أفضل مع إمكانية الدفع على أقساط. في بيوت العقارية، نعرض لك أحدث المشاريع مع معلومات شفافة عن المطوّر والموقع وموعد التسليم.',
    answerFr: 'Les projets de promotion immobiliere sont des programmes residentiels neufs realises par des promoteurs immobilieres licences. Ils comprennent des appartements, des villas et des ensembles residentiels neufs vendus generalement sur plan ou avant la fin de la construction. La vente sur plan permet aux acheteurs d\'obtenir de meilleurs prix avec la possibilite de payer en plusieurs fois. Chez Biyout Immobilier, nous vous presentons les derniers projets avec des informations transparentes sur le promoteur, l\'emplacement et la date de livraison.',
    category: 'new-projects',
  },
  {
    id: 9,
    questionAr: 'هل يمكنني البحث على الخريطة؟',
    questionFr: 'Puis-je rechercher sur la carte ?',
    answerAr: 'نعم، توفر بيوت العقارية خاصية البحث بالخريطة التي تتيح لك تصفح العقارات بشكل مرئي على خريطة الجزائر. يمكنك التكبير والتصغير والتنقل بين المناطق لاكتشاف العقارات المتوفرة في كل منطقة. هذه الخاصية مفيدة جداً لمن يريد استكشاف حي أو مدينة معينة.',
    answerFr: 'Oui, Biyout Immobilier offre une fonctionnalite de recherche par carte qui vous permet de parcourir les biens visuellement sur une carte d\'Algerie. Vous pouvez zoomer, dezoomer et naviguer entre les zones pour decouvrir les biens disponibles dans chaque zone. Cette fonctionnalite est tres utile pour ceux qui souhaitent explorer un quartier ou une ville en particulier.',
    category: 'search',
  },
  {
    id: 10,
    questionAr: 'ما هي خدمة البحث بوقت التنقل؟',
    questionFr: 'Qu\'est-ce que la recherche par temps de trajet ?',
    answerAr: 'خدمة البحث بوقت التنقل هي ميزة متقدمة تتيح لك البحث عن عقارات حسب المسافة الزمنية من مكان معين (مقر العمل، المدرسة، وسط المدينة). بدلاً من البحث حسب المسافة الجغرافية فقط، يمكنك تحديد الحد الأقصى لوقت الوصول ووسيلة التنقل (سيارة، مشي، نقل عام) لتجد عقاراً يناسب نمط حياتك اليومي.',
    answerFr: 'La recherche par temps de trajet est une fonctionnalite avancee qui vous permet de rechercher des biens en fonction de la duree de trajet depuis un lieu donne (lieu de travail, ecole, centre-ville). Au lieu de rechercher uniquement par distance geographique, vous pouvez specifier le temps de trajet maximum et le mode de transport (voiture, a pied, transports en commun) pour trouver un bien adapte a votre quotidien.',
    category: 'search',
  },
  {
    id: 11,
    questionAr: 'كيف أتحقق من موثوقية العقار المعروض؟',
    questionFr: 'Comment verifier la fiabilite d\'une annonce ?',
    answerAr: 'نحرص في بيوت العقارية على التحقق من معلومات كل عقار قبل نشره. نعرض شارة "موثّق" للعقارات التي تم التحقق من وثائقها. ننصح دائماً بزيارة العقار شخصياً قبل اتخاذ أي قرار، والتحقق من شهادة الملكية في المحافظة العقارية. فريقنا متاح لمساعدتك في عملية التحقق والمرافقة الإدارية.',
    answerFr: 'Chez Biyout Immobilier, nous veillons a verifier les informations de chaque bien avant sa publication. Nous affichons un badge "Verifie" pour les biens dont les documents ont ete confirmes. Nous recommandons toujours de visiter le bien en personne avant toute decision et de verifier le titre de propriete aupres de la conservation fonciere. Notre equipe est disponible pour vous aider dans le processus de verification et l\'accompagnement administratif.',
    category: 'trust',
  },
  {
    id: 12,
    questionAr: 'هل يمكن للوكلاء العقاريين الانضمام للمنصة؟',
    questionFr: 'Les agents immobiliers peuvent-ils rejoindre la plateforme ?',
    answerAr: 'بالتأكيد! نرحب بالوكالات العقارية والوسطاء المرخصين للانضمام إلى منصة بيوت العقارية. يمكنكم إدراج عقاراتكم والاستفادة من التغطية الوطنية للمنصة للوصول إلى عملاء في جميع أنحاء الجزائر. تواصلوا معنا عبر صفحة الاتصال لمعرفة المزيد عن برامج الشراكة المتاحة.',
    answerFr: 'Absolument ! Nous accueillons les agences immobiliere et les courtiers licences sur la plateforme Biyout Immobilier. Vous pouvez lister vos biens et beneficier de la couverture nationale de la plateforme pour atteindre des clients dans toute l\'Algerie. Contactez-nous via la page de contact pour en savoir plus sur les programmes de partenariat disponibles.',
    category: 'agencies',
  },
];
