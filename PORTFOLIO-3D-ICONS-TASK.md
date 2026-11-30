# تسک: ارتقای آیکون‌های پرتفلیو با آیکون‌های سه‌بعدی

**وضعیت:** آماده اجرا — پس از تکمیل `UX-UPGRADE-PLAN.md` اجرا شود.
**نوع تسک:** بازطراحی بصری / سیستم آیکون.
**پیش‌نیاز:** تکمیل تسک‌های Intro و Team résumés تا آیکون‌ها یک‌بار و روی نسخه نهایی چیده شوند.

---

## ۱. چرا این نسخه کاستوم شده است؟

پرامپت اصلی برای یک پنل ادمین با `app/admin/`، `app/panel/`، Sidebar آماده و رابط فارسی RTL نوشته شده است. این پروژه یک **پرتفلیو انگلیسی LTR** است و هیچ‌کدام از این ساختارها را ندارد. بنابراین همان هدف (آیکون‌های سه‌بعدی بزرگ و یکدست به‌جای SVGهای خطی ریز) به اجزای واقعی پرتفلیو نگاشت شده است:

| پرامپت اصلی | معادل در این پرتفلیو |
| --- | --- |
| Sidebar آماده و دست‌نخورده | `Navbar`، `MobileMenu`، `SubNavbar` و shell صفحات — دست‌نخورده؛ ساختار Footer هم تغییر نمی‌کند |
| `app/admin/` و `app/panel/` | صفحات عمومی: خانه، پروژه‌ها، جزئیات پروژه، سفارش، مشاوره، ۴۰۴ |
| KPI / Statistics Cards | کارت‌های آمار Intro، کارت‌های مزیت سفارش/مشاوره، کارت‌های مهارت |
| Data Tables و ردیف‌ها | گرید پروژه‌ها، تب‌ها، چیپ‌های مهارت، لیست مراحل |
| RTL فارسی | LTR انگلیسی + تم روشن/تیره |
| آیکون‌های ۳D در `public/icons/sidebar/` | پوشه جدید `public/icons/3d/`؛ در این ریپو ست آماده‌ای وجود ندارد |

> اگر بعداً همین تسک را برای پروژه ITSMIFY (پنل ادمین) خواستید، باید از نسخه اصلی پرامپت با مسیرهای `admin/panel` و RTL استفاده شود؛ این فایل مخصوص همین پرتفلیو است.

---

## ۲. هدف

ارتقای سیستم آیکون پرتفلیو از SVGهای خطی و کوچک به آیکون‌های سه‌بعدی رستری، بزرگ و یکدست، بدون دست‌زدن به ناوبری، فرم‌ها، منطق سایت، انیمیشن‌های AOS، i18n یا لینک‌ها.

- آیکون‌های ۳D فقط جایی استفاده شوند که به درک یا جذابیت کمک می‌کنند: هدر بخش‌ها، کارت‌های اصلی، تب‌ها، empty stateها و CTAهای تصویری.
- آیکون‌های عملکردی (فلش، chevron، بستن، زوم، prev/next، play، spinner) SVG بمانند؛ جایگزینی آن‌ها با تصویر رستری، دسترس‌پذیری و وضوح را خراب می‌کند.
- لوگوهای برند (GitHub، Telegram، React، Next.js، WordPress و…) و لوگوی تکنولوژی‌ها از `/svgs` دست‌نخورده بمانند. آیکون ۳D نباید جای لوگوی برند بنشیند.

---

## ۳. دامنه دقیق

### در دامنه
- `src/app/components/context/HeroSection.tsx` (فقط badge تصویری، در صورت ارزش بصری).
- `src/app/components/context/IntroSection.tsx` (کارت‌های آمار/ویژگی).
- `src/app/components/context/ShowCase.tsx` (هدر تب‌ها و هدر گروه‌های مهارت).
- `src/app/components/custom/teamResumes.tsx` (آیکون کارت معرفی).
- `src/app/components/context/FormSection.tsx` و `src/app/components/custom/form.tsx` (آیکون هدر بخش تماس، نه لوگوی GitHub/Telegram).
- `src/app/(all page)/projects/page.tsx` (هدر صفحه/فیلترها).
- `src/app/(all page)/projects/[slug]/page.tsx` (هدر بخش‌های About/Features/Gallery).
- `src/app/(all page)/order-site/page.tsx` (مراحل، مزیت‌ها، FAQ در صورت نیاز).
- `src/app/(all page)/consult/page.tsx` (هدر، outcomes، benefits، steps).
- `src/app/not-found.tsx` (آیکون ۴۰۴).
- `src/app/components/context/footer.tsx` (فقط آیکون تزئینی CTA؛ ساختار و لینک‌ها دست‌نخورده).

### خارج از دامنه
- `src/app/components/context/navbar.tsx`، `MobileMenu.tsx`، `SubNavbar.tsx`.
- `src/app/components/custom/projectGallery.tsx` و `imageViewer.tsx` (کنترل‌های عملکردی).
- `src/app/components/ui/ThemeToggle.tsx`، `BackToTop.tsx`، `LottieWrapper.tsx`.
- `src/app/api/**`، `src/data/projects.ts` (به‌جز افزودن مسیر آیکون اگر لازم شد)، `src/lib/i18n/en.ts` (فقط افزودن alt در صورت نیاز).
- فایل‌های `/public/svgs/**` و `/public/portfolio-assets/**`.
- مسیرهای `app/admin` یا `app/panel` وجود ندارند و نباید ساخته شوند.

---

## ۴. استراتژی دارایی‌ها

- منبع: `https://free3dicons.com/` یا ستی هم‌خانواده و یکدست. در این ریپو `public/icons/sidebar/` وجود ندارد؛ پس ست جدید باید از صفر ولی با یک زبان بصری ثابت انتخاب شود.
- فرمت نهایی: `.webp` با پس‌زمینه شفاف؛ در صورت نیاز PNG بهینه.
- اندازه: ۵۱۲×۵۱۲ برای کارت‌ها/هدرها، ۲۵۶×۲۵۶ برای آیکون‌های کوچک‌تر؛ نمایش واقعی ۲۴–۵۶px.
- حجم هر فایل هدف: کمتر از ۳۰KB؛ مجموع دارایی‌های جدید هدف: کمتر از ۶۰۰KB.
- همه فایل‌ها داخل `public/icons/3d/` و با نام semantic و kebab-case:
  - `code-window.webp`، `shield-check.webp`، `globe.webp`
  - `layers.webp`، `id-card.webp`، `grid.webp`
  - `server.webp`، `palette.webp`، `wrench.webp`
  - `brief.webp`، `chat.webp`، `rocket.webp`، `compass.webp`
  - `folder-open.webp`، `search.webp`، `empty-box.webp`
- یک manifest در `src/data/icons3d.ts` با نگاشت semantic → `{ src, width, height }` ساخته شود؛ کامپوننت‌ها مسیر خام ننویسند.
- لایسنس هر آیکون بررسی و در صورت نیاز attribution در `public/icons/3d/README.md` ثبت شود.
- دانلود و ذخیره محلی الزامی است؛ hotlink به free3dicons ممنوع (پایداری، سرعت و لایسنس).

---

## ۵. نقشه semantic پیشنهادی

| محل | مفهوم | فایل پیشنهادی | اندازه نمایش |
| --- | --- | --- | ---: |
| Intro: کارت کد | کد تمیز | `code-window.webp` | 40px |
| Intro: کارت کیفیت | تضمین کیفیت | `shield-check.webp` | 40px |
| Intro: کارت بین‌مرزها | دسترسی جهانی | `globe.webp` | 40px |
| ShowCase: تب Skills | لایه‌ها/استک | `layers.webp` | 28px |
| ShowCase: تب Team résumés | هویت/رزومه | `id-card.webp` | 28px |
| ShowCase: تب Portfolio | گرید پروژه | `grid.webp` | 28px |
| ShowCase: هدر Front-end | کد | `code-window.webp` | 32px |
| ShowCase: هدر Styling | پالت | `palette.webp` | 32px |
| ShowCase: هدر Back-end | سرور | `server.webp` | 32px |
| ShowCase: هدر Tools | ابزار | `wrench.webp` | 32px |
| ShowCase: هدر CMS | فایل/ویرایش | `file-edit.webp` | 32px |
| Projects: هدر صفحه | پوشه پروژه‌ها | `folder-open.webp` | 48px |
| Project detail: About | اطلاعات | `info.webp` | 40px |
| Project detail: Features | چک‌لیست | `list-check.webp` | 40px |
| Project detail: Gallery | تصاویر | `images.webp` | 40px |
| Order: مراحل | بریف/گفتگو/کد/تحویل | `brief.webp`، `chat.webp`، `code-window.webp`، `rocket.webp` | 40–48px |
| Consult: outcomes | قطب‌نما/نمودار/سپر | `compass.webp`، `chart.webp`، `shield-check.webp` | 40px |
| Team résumés: کارت معرفی | کاربر/هویت | `user-badge.webp` | 40px |
| Contact: هدر | گفتگو | `chat.webp` | 40px |
| 404 | جستجو | `search.webp` | 64px |

- اگر آیکون مناسب پیدا نشد، از سه‌بعدی‌سازی SVG موجود استفاده نشود؛ یا آیکون هم‌سبک تهیه شود یا همان SVG تمیز بماند. کیفیت و یکدستی مهم‌تر از پرکردن اجباری است.

---

## ۶. کامپوننت مشترک

فایل جدید: `src/app/components/ui/icon3d.tsx`

```tsx
import Image from 'next/image';
import { icons3d, type Icon3dName } from '@/data/icons3d';

type Props = {
  name: Icon3dName;
  size?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
};

export default function Icon3d({ name, size = 40, className = '', priority = false, alt = '' }: Props) {
  const icon = icons3d[name];
  return (
    <Image
      src={icon.src}
      width={icon.width}
      height={icon.height}
      alt={alt}
      sizes={`${size}px`}
      priority={priority}
      className={`shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
```

- `alt=""` برای آیکون تزئینی؛ اگر آیکون تنها محتوای معنادار است، alt از `en.ts` بیاید.
- `priority` فقط برای آیکون above-the-fold (مثلاً Hero) و حداکثر یکی دو مورد.
- `unoptimized` استفاده نشود مگر SVG؛ برای WebP بهینه‌سازی Next کافی است.
- کلاس‌های `drop-shadow` ملایم مجاز؛ فیلتر سنگین یا blend mode ممنوع.

---

## ۷. مراحل اجرا

### گام ۱ — Audit و فهرست
- همه SVGهای تزئینی/موجودیت‌ها در دامنه را فهرست کن: فایل، خط، مفهوم، اندازه فعلی.
- SVGهای عملکردی و برندها را در لیست «دست‌نزن» ثبت کن.
- خروجی: یک جدول کوتاه در همان فایل تسک یا commit message؛ فایل گزارش جداگانه نساز.

### گام ۲ — تهیه دارایی‌ها
- آیکون‌ها را دانلود، پس‌زمینه‌زدایی و به WebP تبدیل کن.
- یکدستی نور/زاویه/پالت را چشمی بررسی کن؛ ترکیب سبک clay و flat در یک صفحه ممنوع.
- manifest و `README` لایسنس را بساز.

### گام ۳ — کامپوننت
- `Icon3d` و manifest را اضافه کن.
- یک صفحه آزمایشی موقت نساز؛ مستقیماً در بخش‌های واقعی استفاده کن.

### گام ۴ — جایگزینی صفحه‌به‌صفحه
- Intro → ShowCase → Projects → Project detail → Order → Consult → Contact → 404.
- در هر صفحه فقط آیکون‌های تعریف‌شده در نقشه را عوض کن؛ چیدمان و فاصله‌ها را دوباره طراحی نکن.
- اندازه/تراز کارت‌ها بعد از تعویض آیکون تنظیم شود تا baseline متن نپرد.

### گام ۵ — عملکرد و QA
- `next/image` با width/height و sizes؛ CLS صفر.
- بررسی شبکه: هیچ ۴۰۴ یا تصویر خارجی.
- موبایل/تبلت/دسکتاپ، روشن/تیره.

---

## ۸. پرامپت کاستوم و آماده استفاده

```text
# Role & Objective

You are an expert Next.js 15, React 19 and Tailwind CSS v4 frontend engineer. This repository is the English/LTR portfolio for WebLab City. The navigation, layout shell, routing, forms, API calls, i18n, theme system and AOS animations are already completed and must remain strictly untouched, except for the presentational icon replacements explicitly listed below.

Your task is to refactor the public portfolio UI by replacing small, flat SVG icons used for entities, metrics, section headers, tabs, feature cards and empty states with large, vibrant, consistent 3D raster icons (.webp or .png) sourced from https://free3dicons.com/. No existing 3D icon set exists in this repository, so choose one coherent family and keep lighting, angle and palette consistent.

# Project Map

- Home: src/app/components/context/HeroSection.tsx, IntroSection.tsx, ShowCase.tsx, FormSection.tsx
- Shared cards/forms: src/app/components/custom/teamResumes.tsx, form.tsx
- Projects: src/app/(all page)/projects/page.tsx and [slug]/page.tsx
- Order: src/app/(all page)/order-site/page.tsx
- Consult: src/app/(all page)/consult/page.tsx
- Contact and footer: src/app/components/context/footer.tsx
- 404: src/app/not-found.tsx

There are no app/admin or app/panel directories. Do not create them. Do not invent dashboard pages, tables or KPIs.

# Replacement Rules

1. Use 3D icons for section headers, main feature/stat cards, tabs, category filters, empty states and large CTAs.
2. Keep all functional icons as SVG: arrows, chevrons, close, zoom, previous/next, spinner, theme toggle, back-to-top, form controls.
3. Keep brand and technology logos as their existing SVG/PNG assets: GitHub, Telegram, React, Next.js, TypeScript, WordPress, etc. Never replace a brand logo with a generic 3D icon.
4. Do not modify src/app/components/context/navbar.tsx, MobileMenu.tsx or SubNavbar.tsx.
5. Do not change routing, state management, API calls, validation, analytics, AOS attributes or SEO metadata.
6. Keep all user-facing copy in src/lib/i18n/en.ts. Do not hard-code new strings.
7. Maintain the existing dark/light theme and the English LTR layout. The UI must not become RTL or Persian.

# Asset Rules

- Store every asset locally in public/icons/3d/ with semantic kebab-case names.
- Use transparent WebP, consistent lighting/angle/palette, and a coherent clay/3D style.
- Target under 30 KB per icon and under 600 KB total.
- Create src/data/icons3d.ts as the single semantic manifest.
- Verify the license for every downloaded icon and record attribution if required.
- Never hotlink to free3dicons.com or another CDN.

# Image Handling

- Use next/image for every 3D asset.
- Always set width, height, sizes and object-contain.
- Use priority only for the first above-the-fold icon; lazy-load the rest.
- Decorative icons use alt=""; meaningful icons take alt text from en.ts.
- Prevent layout shift by reserving the exact rendered size.

# Component

Create src/app/components/ui/icon3d.tsx with a typed name prop backed by src/data/icons3d.ts. It must render next/image with a square box, object-contain and configurable size/className/priority/alt. Do not duplicate image markup in pages.

# Execution Order

1. Audit presentational icons and list functional/brand icons that must stay.
2. Prepare and optimize the local 3D assets and manifest.
3. Build Icon3d.
4. Replace icons section by section: Intro stats, ShowCase tabs/group headers, Projects header/filters, Project detail section headers, Order steps/benefits, Consult outcomes/benefits, Contact header, 404.
5. Tune spacing and alignment only where the new icon size requires it.
6. Run type-check, production build and visual QA.

# Constraints

- Do not touch the completed navigation or page shell.
- Do not break responsive layouts, forms, API calls, validation or existing links.
- Do not replace a clean inline SVG with a low-quality raster icon. If no good 3D match exists, leave the SVG.
- Do not add admin/panel routes, tables or dashboard components.
- Do not introduce a new animation library for icons.

# Acceptance Criteria

- All targeted presentational icons use local 3D assets through Icon3d.
- Navigation, routing, forms and APIs are unchanged.
- No broken images, no external image requests, no layout shift.
- Works at 390px, 768px and 1440px in light and dark themes.
- tsc --noEmit and next build pass.
- No Persian text and no new hard-coded UI copy.
```

---

## ۹. عملکرد و بودجه

- هر تصویر `width`/`height` صریح داشته باشد؛ CLS ناشی از آیکون باید صفر باشد.
- `sizes` دقیق با اندازه نمایش؛ برای آیکون ۴۰px نیازی به نسخه ۵۱۲px در موبایل نیست.
- فقط Hero یا اولین آیکون above-the-fold `priority`؛ بقیه lazy.
- مجموع درخواست‌های تصویری جدید در صفحه خانه حداکثر ۶–۸ مورد.
- Lighthouse Performance قبل/بعد مقایسه شود؛ افت بیش از ۵ امتیاز قابل قبول نیست.
- در شبکه Slow 4G، آیکون‌ها نباید LCP را به تعویق بیندازند.

---

## ۱۰. معیار پذیرش نهایی
- [ ] همه آیکون‌های هدف از `public/icons/3d/` و از طریق `Icon3d` رندر می‌شوند.
- [ ] هیچ SVG عملکردی یا لوگوی برند حذف نشده است.
- [ ] `Navbar`، `MobileMenu`، `SubNavbar` و routing بدون تغییرند.
- [ ] هیچ فایل گم‌شده/۴۰۴ تصویری در کنسول و شبکه نیست.
- [ ] در ۳۹۰/۷۶۸/۱۴۴۰ و تم روشن/تیره چیدمان درست است.
- [ ] `npx tsc --noEmit` و `npm run build` سبزند.
- [ ] هیچ متن hard-code جدید یا کاراکتر فارسی اضافه نشده است.
- [ ] لیست آیکون‌ها، منبع و لایسنس در `public/icons/3d/README.md` ثبت شده است.

---

## ۱۱. ریسک‌ها
- **یکدستی سبک:** آیکون‌های free3dicons تنوع زیادی دارند؛ قبل از دانلود، یک ست هم‌خانواده انتخاب شود.
- **حجم:** WebPهای ۵۱۲px می‌توانند سنگین شوند؛ بهینه‌سازی و اندازه نمایش واقعی اجباری است.
- **خوانایی:** آیکون ۳D پشت متن یا در ردیف‌های فشرده شلوغ می‌کند؛ در آن موارد SVG تمیز بهتر است.
- **برندها:** جایگزینی لوگوی GitHub/Telegram با آیکون ۳D، تشخیص برند را از بین می‌برد.
- **آیکون‌های performance-critical:** دکمه‌های کنترل گالری باید SVG بمانند تا در همه اندازه‌ها شارپ باشند.
- **لایسنس:** بعضی آیکون‌ها نیاز به attribution دارند؛ قبل از استفاده بررسی شود.
- **تداخل با UX plan:** این تسک بعد از نهایی‌شدن Intro و کارت معرفی اجرا شود تا آیکون‌ها دوباره کاری نشوند.