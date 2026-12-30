export interface Agency {
  id: string;
  nameAr: string;
  nameFr: string;
  wilayaCode: number;
  wilayaAr: string;
  wilayaFr: string;
  cityAr: string;
  cityFr: string;
  addressAr: string;
  addressFr: string;
  phone: string;
  specialtiesAr: string[];
  specialtiesFr: string[];
  listingCount: number;
  verified: boolean;
}

export const sampleAgencies: Agency[] = [
  {
    id: 'a1',
    nameAr: 'بيوت العقارية - المقر الرئيسي',
    nameFr: 'Biyout Immobilier - Siege social',
    wilayaCode: 54,
    wilayaAr: 'تقرت',
    wilayaFr: 'Touggourt',
    cityAr: 'تقرت',
    cityFr: 'Touggourt',
    addressAr: 'حي النصر، تقرت، ولاية ورقلة',
    addressFr: 'Hai El Nasr, Touggourt, Wilaya d\'Ouargla',
    phone: '+213 555 567 890',
    specialtiesAr: ['بيع العقارات', 'شراء العقارات', 'الإيجار', 'مرافقة إدارية'],
    specialtiesFr: ['Vente', 'Achat', 'Location', 'Accompagnement administratif'],
    listingCount: 45,
    verified: true,
  },
  {
    id: 'a2',
    nameAr: 'وكالة النخبة العقارية',
    nameFr: 'Agence Elite Immobilier',
    wilayaCode: 16,
    wilayaAr: 'الجزائر',
    wilayaFr: 'Alger',
    cityAr: 'الجزائر العاصمة',
    cityFr: 'Alger',
    addressAr: 'شارع ديدوش مراد، الجزائر العاصمة',
    addressFr: 'Rue Didouche Mourad, Alger',
    phone: '+213 555 123 456',
    specialtiesAr: ['شقق فاخرة', 'فلل', 'مشاريع جديدة'],
    specialtiesFr: ['Appartements de luxe', 'Villas', 'Projets neufs'],
    listingCount: 78,
    verified: true,
  },
  {
    id: 'a3',
    nameAr: 'دار العقار',
    nameFr: 'Dar El Aqar',
    wilayaCode: 31,
    wilayaAr: 'وهران',
    wilayaFr: 'Oran',
    cityAr: 'وهران',
    cityFr: 'Oran',
    addressAr: 'شارع لاربي بن مهيدي، وهران',
    addressFr: 'Rue Larbi Ben M\'hidi, Oran',
    phone: '+213 555 234 567',
    specialtiesAr: ['بيع', 'إيجار', 'تسويق عقاري'],
    specialtiesFr: ['Vente', 'Location', 'Marketing immobilier'],
    listingCount: 62,
    verified: true,
  },
  {
    id: 'a4',
    nameAr: 'مؤسسة الجسر العقارية',
    nameFr: 'Ets. El Geisr Immobilier',
    wilayaCode: 25,
    wilayaAr: 'قسنطينة',
    wilayaFr: 'Constantine',
    cityAr: 'قسنطينة',
    cityFr: 'Constantine',
    addressAr: 'حي علي منجلي، قسنطينة',
    addressFr: 'Ali Mendjeli, Constantine',
    phone: '+213 555 345 678',
    specialtiesAr: ['سكنات جديدة', 'أراضي', 'مشاريع الترقية العقارية'],
    specialtiesFr: ['Logements neufs', 'Terrains', 'Promotion immobiliere'],
    listingCount: 34,
    verified: true,
  },
  {
    id: 'a5',
    nameAr: 'وكالة الساحل العقارية',
    nameFr: 'Agence Cote Immobilier',
    wilayaCode: 6,
    wilayaAr: 'بجاية',
    wilayaFr: 'Bejaia',
    cityAr: 'بجاية',
    cityFr: 'Bejaia',
    addressAr: 'وسط المدينة، بجاية',
    addressFr: 'Centre-ville, Bejaia',
    phone: '+213 555 456 789',
    specialtiesAr: ['عطل صيفية', 'فلل بحرية', 'سياحة عقارية'],
    specialtiesFr: ['Locations estivales', 'Villas de mer', 'Tourisme immobilier'],
    listingCount: 28,
    verified: true,
  },
  {
    id: 'a6',
    nameAr: 'الشروق للتسويق العقاري',
    nameFr: 'Chorouk Marketing Immobilier',
    wilayaCode: 19,
    wilayaAr: 'سطيف',
    wilayaFr: 'Setif',
    cityAr: 'سطيف',
    cityFr: 'Setif',
    addressAr: 'شارع 8 ماي 1945، سطيف',
    addressFr: 'Boulevard 8 Mai 1945, Setif',
    phone: '+213 555 678 901',
    specialtiesAr: ['محلات تجارية', 'مكاتب', 'أراضي صناعية'],
    specialtiesFr: ['Locaux commerciaux', 'Bureaux', 'Terrains industriels'],
    listingCount: 41,
    verified: false,
  },
];
