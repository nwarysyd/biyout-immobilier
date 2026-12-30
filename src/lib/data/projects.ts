export interface NewProject {
  id: string;
  nameAr: string;
  nameFr: string;
  developerAr: string;
  developerFr: string;
  wilayaCode: number;
  wilayaAr: string;
  wilayaFr: string;
  cityAr: string;
  cityFr: string;
  typeAr: string;
  typeFr: string;
  status: 'in-progress' | 'planned' | 'completed';
  deliveryDate: string;
  unitTypes: string[];
  descriptionAr: string;
  descriptionFr: string;
  priceRange: string;
  images: string[];
}

export const sampleProjects: NewProject[] = [
  {
    id: 'p1',
    nameAr: 'إقامة النخيل',
    nameFr: 'Residence El Nakhil',
    developerAr: 'مجموعة الإعمار للترقية العقارية',
    developerFr: 'Groupe El I\'mar Promotion',
    wilayaCode: 16,
    wilayaAr: 'الجزائر',
    wilayaFr: 'Alger',
    cityAr: 'الجزائر العاصمة',
    cityFr: 'Alger',
    typeAr: 'مجمع سكني',
    typeFr: 'Ensemble residentiel',
    status: 'in-progress',
    deliveryDate: '2027-03',
    unitTypes: ['شقة F3', 'شقة F4', 'دوبلكس'],
    descriptionAr: 'مجمع سكني راق في حي باب الزوار بالجزائر العاصمة، يتضمن 120 وحدة سكنية بتصاميم عصرية ومرافق مشتركة عالية المستوى تشمل حدائق ومسبح وصالة رياضية وموقف سيارات تحت أرضي.',
    descriptionFr: 'Ensemble residentiel haut de gamme a Bab Ezzouar, Alger, comprenant 120 unites residentielles au design moderne et des equipements communs de haut niveau incluant jardins, piscine, salle de sport et parking souterrain.',
    priceRange: '25,000,000 - 38,000,000 د.ج',
    images: ['/images/project-1.jpg'],
  },
  {
    id: 'p2',
    nameAr: 'حدائق الأندلس',
    nameFr: 'Jardins d\'Andalousie',
    developerAr: 'شركة الأندلس العقارية',
    developerFr: 'SARL Andalous Immobilier',
    wilayaCode: 31,
    wilayaAr: 'وهران',
    wilayaFr: 'Oran',
    cityAr: 'وهران',
    cityFr: 'Oran',
    typeAr: 'فلل سكنية',
    typeFr: 'Villas residentielles',
    status: 'in-progress',
    deliveryDate: '2026-12',
    unitTypes: ['فيلا T4', 'فيلا T5', 'فيلا T6'],
    descriptionAr: 'مشروع فلل سكنية فاخرة في حي الكانتاوي بوهران، 24 فيلا مع حدائق خاصة ومسابح. التصميم مستوحى من العمارة الأندلسية مع لمسات عصرية. كل فيلا تتضمن موقف سيارات وغرفة خادمة.',
    descriptionFr: 'Projet de villas residentielles de luxe a El Kantawi, Oran, 24 villas avec jardins prives et piscines. Design inspire de l\'architecture andalouse avec des touches modernes. Chaque villa comprend un parking et une chambre de service.',
    priceRange: '55,000,000 - 85,000,000 د.ج',
    images: ['/images/project-2.jpg'],
  },
  {
    id: 'p3',
    nameAr: 'برج قسنطينة',
    nameFr: 'Tour Constantine',
    developerAr: 'مؤسسة البناء والحديث',
    developerFr: 'Ets. El Binaa Wa El Hadith',
    wilayaCode: 25,
    wilayaAr: 'قسنطينة',
    wilayaFr: 'Constantine',
    cityAr: 'قسنطينة',
    cityFr: 'Constantine',
    typeAr: 'برج سكني',
    typeFr: 'Tour residentielle',
    status: 'planned',
    deliveryDate: '2028-06',
    unitTypes: ['شقة F2', 'شقة F3', 'شقة F4', 'بنتهاوس'],
    descriptionAr: 'برج سكني شاهق في وسط مدينة قسنطينة بتصميم معماري حديث، يتضمن 80 وحدة سكنية مع إطلالات بانورامية على المدينة ووادي الرمال. المشروع يتضمن تجارة وصالات رياضية.',
    descriptionFr: 'Tour residentielle imposante au centre de Constantine au design architectural moderne, comprenant 80 unites residentielles avec vues panoramiques sur la ville et le Rhumel. Le projet comprend des espaces commerciaux et des salles de sport.',
    priceRange: '18,000,000 - 32,000,000 د.ج',
    images: ['/images/project-3.jpg'],
  },
  {
    id: 'p4',
    nameAr: 'واحة تقرت السكنية',
    nameFr: 'Oasis Residentielle Touggourt',
    developerAr: 'شركة واحة الجنوب للتعمير',
    developerFr: 'SPA Wahat El Djanooub',
    wilayaCode: 54,
    wilayaAr: 'تقرت',
    wilayaFr: 'Touggourt',
    cityAr: 'تقرت',
    cityFr: 'Touggourt',
    typeAr: 'حي سكني',
    typeFr: 'Quartier residentiel',
    status: 'in-progress',
    deliveryDate: '2026-09',
    unitTypes: ['شقة F2', 'شقة F3', 'منزل T4'],
    descriptionAr: 'حي سكني جديد في تقرت يتضمن 60 وحدة سكنية متنوعة مع بنية تحتية متكاملة: طرقات معبدة، مساحات خضراء، مسجد، ومدرسة. تصميم يراعي المناخ الصحراوي مع عزل حراري عالي ومساحات مظللة.',
    descriptionFr: 'Nouveau quartier residentiel a Touggourt comprenant 60 unites residentielles variees avec des infrastructures completes : routes pavees, espaces verts, mosque et ecole. Conception adaptee au climat desertique avec une isolation thermique elevee et des espaces ombrages.',
    priceRange: '12,000,000 - 22,000,000 د.ج',
    images: ['/images/project-4.jpg'],
  },
  {
    id: 'p5',
    nameAr: 'أفق سطيف',
    nameFr: 'Horizon Setif',
    developerAr: 'مجموعة الأفق للتعمير',
    developerFr: 'Groupe Horizon Amenagement',
    wilayaCode: 19,
    wilayaAr: 'سطيف',
    wilayaFr: 'Setif',
    cityAr: 'سطيف',
    cityFr: 'Setif',
    typeAr: 'مجمع سكني وتجاري',
    typeFr: 'Ensemble residentiel et commercial',
    status: 'completed',
    deliveryDate: '2025-06',
    unitTypes: ['شقة F3', 'شقة F4', 'محل تجاري'],
    descriptionAr: 'مجمع متكامل في سطيف يجمع بين السكن والتجارة، يتضمن 90 وحدة سكنية و15 محل تجاري في الطابق الأرضي. المشروع منجز وجاهز للتسليم مع تشطيبات عالية الجودة.',
    descriptionFr: 'Ensemble integre a Setif alliant residence et commerce, comprenant 90 unites residentielles et 15 locaux commerciaux au rez-de-chaussee. Le projet est termine et pret a etre livre avec des finitions de haute qualite.',
    priceRange: '15,000,000 - 24,000,000 د.ج',
    images: ['/images/project-5.jpg'],
  },
];
