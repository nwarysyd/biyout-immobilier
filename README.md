# بيوت العقارية | Biyout Immobilier

منصة عقارية جزائرية متميزة ثنائية اللغة — Premium bilingual real estate platform for Algeria, covering all 58 wilayas.

**المقر الرئيسي**: حي النصر، تقرت، ولاية ورقلة، الجزائر
**Headquarters**: Hai El Nasr, Touggourt, Ouargla, Algeria

---

## نظرة عامة | Overview

منصة هجينة بين موقع وكالة عقارية وبوابة عقارات وطنية، تدعم:

- **بيع، إيجار، عطل صيفية، مشاريع قيد الإنجاز** — Sale, rent, holiday rentals, off-plan projects
- **دعم ثنائي اللغة كامل**: العربية (RTL) والفرنسية (LTR) مع مبدّل لغة فوري
- **الوضع الليلي والنهاري** — Dark mode / light mode
- **تغطية وطنية**: كل الولايات الـ 58 الجزائرية
- **13 صفحة كاملة**: الرئيسية، العقارات، تفاصيل العقار، الخدمات، من نحن، أضف عقارك، اتصل بنا، الأسئلة الشائعة، العطل الصيفية، المشاريع الجديدة، صفحات الولايات، دليل الوكالات، المدوّنة

## التقنيات | Tech Stack

- **Next.js 16** (App Router, standalone output) + TypeScript 5
- **Tailwind CSS 4** + **shadcn/ui** (New York style)
- **Zustand** لإدارة الحالة (SPA client-side routing)
- **next-themes** للوضع الليلي
- **Lucide Icons**
- خطوط: **Noto Sans Arabic** (العربية) + **Inter** (الفرنسية)

## الهوية البصرية | Brand

- **الاسم**: بيوت العقارية / Biyout Immobilier
- **الشعار**: طريقك إلى عقارك المثالي / Votre chemin vers le bien idéal
- **اللون الأساسي**: Deep Teal — `oklch(0.38 0.065 185)` — رمز الثقة والجدية
- **أسلوب التصميم**: هادئ، تحريري، بريميوم — مساحات واسعة، حدود ناعمة، ظلال خفيفة

## التشغيل | Getting Started

### المتطلبات

- Node.js 18+ أو Bun
- Git

### خطوات التثبيت

```bash
# 1. استنساخ المشروع
git clone https://github.com/nwarysyd/biyout-immobilier.git
cd biyout-immobilier

# 2. تثبيت الاعتماديات
bun install        # أو: npm install

# 3. توليد مكونات واجهة shadcn/ui (انظر ملاحظة أدناه)
bash scripts/setup-ui.sh

# 4. تشغيل خادم التطوير
bun run dev       # أو: npm run dev
```

ثم افتح `http://localhost:3000`

### ملاحظة حول مكونات shadcn/ui

مجلد `src/components/ui/` يحتوي على مكونات **shadcn/ui** القياسية (boilerplate) ولم يُضمَّن في هذا المستودع لتخفيف حجمه. السكريبت `scripts/setup-ui.sh` يولّدها تلقائياً بنفس الإعدادات (New York style) عبر أمر واحد:

```bash
bunx --bun shadcn@latest add accordion alert alert-dialog aspect-ratio avatar \
  badge button calendar card carousel chart checkbox collapsible command \
  context-menu dialog drawer dropdown-menu form hover-card input input-otp \
  label menubar navigation-menu popover progress radio-group resizable \
  scroll-area select separator sheet sidebar skeleton slider sonner switch \
  table tabs textarea toast toggle toggle-group tooltip
```

> **مهم**: احرص على أن ملف `components.json` الموجود في المستودع (New York style, `/src` aliases) يُقرأ قبل توليد المكونات — لا تعدّل إعدادات shadcn عند التوليد.

## هيكل المشروع | Project Structure

```
├── prisma/                  # مخطط Prisma (SQLite)
├── public/                   # الشعار والملفات الثابتة
├── scripts/
│   └── setup-ui.sh           # توليد مكونات shadcn/ui
└── src/
    ├── app/                 # الصفحة الرئيسية (SPA) + layout + globals.css
    ├── components/
    │   ├── home/            # أقسام الصفحة الرئيسية (Hero, Featured, ...)
    │   ├── layout/          # الهيدر، الفوتر، زر واتساب
    │   ├── listings/        # صفحة العقارات مع الفلاتر
    │   ├── pages/           # الصفحات الداخلية (خدمات، من نحن، ...)
    │   ├── property/        # صفحة تفاصيل العقار
    │   ├── shared/          # PropertyCard, Logo, LanguageSwitcher, ThemeToggle
    │   └── ui/              # مكونات shadcn/ui (تُولّد عبر setup-ui.sh)
    ├── hooks/               # use-mobile, use-toast
    └── lib/
        ├── data/            # wilayas, properties, faq, agencies, projects, blog
        ├── i18n/             # نظام الترجمة الكامل (عربية + فرنسية)
        └── store.ts          # متجر Zustand (اللغة، الصفحة، الفلاتر)
```

## البنية المعمارية | Architecture

- **SPA**: توجيه من جهة العميل عبر Zustand (`currentPage`) — صفحة واحدة `src/app/page.tsx` تعرض 13 "صفحة"
- **i18n**: كائن ترجمات ثابت `translations.ts` (~200 مفتاح لكل لغة) مع دعم RTL/LTR ديناميكي
- **البيانات**: ملفات TypeScript ثابتة قابلة للاستبدال لاحقاً بقاعدة بيانات/Prisma
- **الحالة**: `useAppStore` — اللغة، الصفحة الحالية، معرف العقار المحدد، الولاية المحددة، فلاتر البحث

## خارطة الطريق | Roadmap (المرحلة 2 و 3)

- المفضلة والبحوث المحفوظة + تنبيهات
- لوحة تحكم المستخدم ووكالات موثّقة
- مقارنة المشاريع وأداة تقييم العقار
- حجز العطل الصيفية أونلاين
- تكامل خرائط Google الفعلي وبحث وقت التنقل (commute search)
- SEO متقدم وصفحات مدينة/حي ديناميكية

## الرخصة | License

جميع الحقوق محفوظة — بيوت العقارية © 2026 | All rights reserved — Biyout Immobilier
