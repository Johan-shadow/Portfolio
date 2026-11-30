# پلن ارتقای تجربه و رابط کاربری پرتفلیو

**وضعیت:** آماده اجرا — هنوز هیچ تغییری در کد اعمال نشده است.
**دامنه:** بازطراحی `IntroSection`، جایگزینی `alert` فرم‌ها با مدال، افزودن معرفی شخصی در تب `Team résumés`، و انتقال لینک‌های GitHub/Telegram به متغیرهای محیطی.
**فایل مرتبط:** `src/lib/i18n/en.ts` تنها منبع متن است؛ هیچ متن جدیدی نباید خارج از آن hard-code شود.
**نحوه استفاده:** وقتی درخواست اجرا دادید، تسک‌ها را به ترتیب بخش ۷ انجام بده و بعد از هر تسک چک‌لیست همان بخش را کامل کن.

---

## ۱. تصمیم‌های قطعی قبل از اجرا

| موضوع | تصمیم |
| --- | --- |
| کتابخانه مدال | `@headlessui/react` نسخه `^2.2` |
| دلیل انتخاب | Dialog آماده، focus trap و بستن با Escape، سازگار با React 19 و Tailwind، بدون CSS تحمیلی. `sweetalert2` ظاهر قدیمی و CSS سنگین دارد و `sonner` toast است نه مدال. |
| انیمیشن Intro | فقط CSS و یک کامپوننت کوچک client برای spotlight/parallax؛ بدون Framer Motion |
| معرفی شخصی | اول‌شخص، کوتاه، بدون عکس ساختگی و بدون آمار غیرقابل اثبات؛ مونوگرام برند به‌جای آواتار |
| فایل env | `.env.local` برای مقادیر واقعی (git-ignored) و `.env.example` برای نمونه قابل commit |
| منبع لینک‌ها | فقط `src/lib/social.ts`؛ هیچ کامپوننتی مستقیم `process.env` را نخواند |
| جهت و زبان | انگلیسی LTR، تاریک/روشن، بدون بازگشت به RTL |

> **نکته مهم:** متغیرهای `NEXT_PUBLIC_*` در زمان build داخل باندل قرار می‌گیرند. بعد از تغییر `.env.local` باید dev server ری‌استارت یا پروژه دوباره build شود.

---

## ۲. وضعیت فعلی (Audit)

### ۲.۱ IntroSection
- فایل: `src/app/components/context/IntroSection.tsx`.
- چیدمان فعلی کاملاً وسط‌چین است: `Ttlsec` وسط‌چین، دو دکمه ۲۰۰ پیکسلی و سه کارت `BoxView` با اعداد ثابت `2`، `3` و `4`.
- متن درباره ما یک پاراگراف بلند و وسط‌چین با `leading-10` است؛ در دسکتاپ فضای خالی زیادی تولید می‌کند و در موبایل خواندنش سخت است.
- `BoxView` لینک `href="#"` دارد و کلیک روی کارت صفحه را به بالا می‌پراند؛ برای این بخش مناسب نیست.
- آیکون‌ها SVG خطی و تکراری‌اند؛ پس‌زمینه هیچ لایه بصری یا تعامل مشخصی ندارد.

### ۲.۲ فرم‌ها و alert
- `src/app/components/custom/form.tsx` (فرم Send a message): دو `alert` برای موفقیت/خطا.
- `src/app/(all page)/order-site/OrderForm.tsx`: دو `alert` و یک حالت موفقیت inline (`done`).
- `src/app/(all page)/consult/ConsultForm.tsx`: دو `alert` و همان حالت inline.
- مجموعاً ۷ نقطه `alert` در سه فایل؛ تجربه ناهماهنگ، غیرقابل استایل‌دهی و بدون focus management.

### ۲.۳ تب Team résumés
- `src/app/components/custom/teamResumes.tsx` وقتی `teamResumes` خالی است یک کارت بزرگ empty-state نشان می‌دهد.
- `src/data/team.ts` عمداً خالی است تا PDF جعلی نمایش داده نشود؛ نتیجه اینکه تب عملاً خالی و بی‌هدف است.
- هیچ معرفی شخصی یا لینک GitHub در این تب وجود ندارد.

### ۲.۴ لینک‌های اجتماعی
- GitHub و Telegram در `HeroSection.tsx`، `footer.tsx` و `form.tsx` hard-code شده‌اند.
- دو هندل تلگرام (`@smy_shadow` و `@itsnobdy`) در فوتر و فرم تکرار شده‌اند؛ تغییر آینده نیازمند ویرایش چند فایل است.
- `en.footer` متن `builtBy: 'by smy_shadow'` دارد.

---

## ۳. تسک ۱ — بازطراحی IntroSection

### هدف
یک بخش «درباره ما» به سبک استودیوهای انگلیسی‌زبان: چپ‌چین، تایپوگرافی درشت و مطمئن، فضای خالی کنترل‌شده، پس‌زمینه زنده اما نه شلوغ، و یک کارت بصری تعاملی در سمت راست.

### ۳.۱ چیدمان جدید

```text
┌───────────────────────────────┬──────────────────────┐
│ ABOUT WEBLAB CITY             │  [Available badge]   │
│ Small team.                   │                      │
│ Serious craft.                │   floating orbit     │
│ lede + two short paragraphs    │   W / stack chips    │
│ [View our work] [Consultation]│                      │
│ [stat] [stat] [stat]          │  [Currently building]│
└───────────────────────────────┴──────────────────────┘
```

- ریشه: `Section` با `relative isolate overflow-hidden py-20 md:py-28` و `max-w-[1440px]`.
- گرید: `grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center`.
- ستون متن: `lg:col-span-7`؛ ستون بصری: `lg:col-span-5`.
- در موبایل متن اول، کارت بصری بعد؛ کارت حداکثر `max-w-[460px] mx-auto lg:mx-0`.
- حذف `text-center` از بدنه و حذف `Ttlsec` وسط‌چین از این بخش (Ttlsec برای بخش‌های دیگر می‌ماند).

### ۳.۲ تایپوگرافی و محتوا
- eyebrow: متن کوچک uppercase با `tracking-[0.22em] text-xs text-[#a78bfa]` و یک خط گرادیانی کنارش.
- headline: دو خط با `text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.03] tracking-[-0.03em]`؛ خط دوم گرادیان بنفش-آبی.
- lede: `mt-6 max-w-[56ch] text-base md:text-lg leading-8 text-gray-300`.
- بدنه: دو پاراگراف کوتاه، هرکدام حداکثر ۲ تا ۳ خط؛ جای پاراگراف بلند فعلی.
- دکمه‌ها: `flex flex-col sm:flex-row gap-3`؛ هر دکمه `min-w-[180px]`؛ در موبایل تمام‌عرض.
- متن‌ها از `en.home.about` خوانده شوند؛ هیچ متن inline نماند.

### ۳.۳ کپی پیشنهادی (انگلیسی نهایی)
این کلیدها به `en.home.about` اضافه/جایگزین می‌شوند:

```ts
eyebrow: 'Independent web studio',
headlineLead: 'Small team.',
headlineAccent: 'Serious craft.',
lede: 'Fast, accessible websites with a little personality — built to last longer than the launch.',
body: [
  'WebLab City is an independent web studio. We design and build modern sites and web apps — sometimes from a blank file, sometimes on top of a solid template.',
  'The goal is always the same: a clean result, an honest timeline and an interface that gets out of the way. We are a small team, so you talk to the people doing the work.',
],
visual: {
  status: 'Available for new projects',
  stackLabel: 'Core stack',
  currentlyTitle: 'Currently building',
  currentlyText: 'A custom dashboard for a growing service team.',
  note: 'Design → build → launch',
},
```

- `title` و `description` فعلی حذف نشوند؛ ممکن است در جای دیگری استفاده شوند. Intro فقط از کلیدهای جدید بخواند.
- `stats` فعلی (Clean code / Quality / Beyond borders) حفظ شوند؛ اعداد `2/3/4` حذف شوند.

### ۳.۴ پس‌زمینه «جینگولکی» و لایه‌ها
سه لایه، همه با `pointer-events-none` و `aria-hidden`:
1. **Aurora:** دو یا سه radial-gradient بزرگ با رنگ‌های `#6366f1`، `#a855f7` و `#22d3ee` با opacity حدود ۰.۱۲–۰.۲۰؛ انیمیشن آرام ۲۰–۲۴ ثانیه‌ای با `translate` و `scale`.
2. **Grid:** شبکه نقطه‌ای یا خطی ۱ پیکسلی با mask محو در لبه‌ها؛ opacity بسیار کم.
3. **Noise:** بافت SVG/data-URI با opacity ۰.۰۳–۰.۰۵ برای جلوگیری از باندینگ گرادیان.
- یک یا دو شکل هندسی شناور (ring و rounded square) با blur کم و حرکت ۱۲–۱۸ ثانیه‌ای.
- همه انیمیشن‌ها فقط `transform` و `opacity`؛ هیچ `top/left/filter` متحرک نباشد.
- در `prefers-reduced-motion: reduce` همه انیمیشن‌ها متوقف شوند.
- در `html.light` نسخه روشن لایه‌ها با opacity کمتر و رنگ‌های ملایم‌تر تعریف شود؛ متن روی پس‌زمینه باید کنتراست AA داشته باشد.

### ۳.۵ کارت بصری تعاملی
کامپوننت جدید: `src/app/components/context/AboutVisual.tsx` با `'use client'`.

- قاب: `rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-7 shadow-2xl`.
- بالای کارت: پیل status با نقطه سبز pulse و متن `visual.status`.
- مرکز: مونوگرام `W` داخل حلقه گرادیانی؛ سه چیپ شناور `Next.js`، `React`، `WordPress` با موقعیت absolute و animation float.
- پایین: مینی‌کارت `visual.currentlyTitle` / `visual.currentlyText` با آیکون کوچک.
- تعامل spotlight: با `pointermove` مختصات به CSS variableهای `--mx` و `--my` روی کارت ست شود و یک radial-gradient دنبال موس حرکت کند.
- tilt: حداکثر ۳ درجه بر اساس موقعیت pointer؛ با `requestAnimationFrame` و مستقیم روی `style`، بدون setState در هر حرکت.
- در `pointerType === 'touch'` یا `prefers-reduced-motion` tilt و spotlight غیرفعال شوند.
- در موبایل چیپ‌ها به یک ردیف ساده زیر مونوگرام تبدیل شوند تا از قاب بیرون نزنند.

### ۳.۶ کارت‌های آمار
- به‌جای `BoxView` سه کارت جمع‌وجمع با آیکون، عنوان و زیرعنوان.
- هر کارت `rounded-2xl border border-white/10 bg-white/[0.03] p-4`؛ hover فقط border و translate خیلی کم.
- هیچ عدد ساختگی نمایش داده نشود؛ اگر عدد لازم بود، فقط `10` پروژه (داده واقعی `projects`) یا `2` مسیر ساخت (Custom/WordPress) استفاده شود.
- کل کارت می‌تواند لینک باشد، اما فقط با href واقعی؛ `href="#"` ممنوع.

### ۳.۷ فایل‌های درگیر
- `src/app/components/context/IntroSection.tsx` (بازنویسی).
- `src/app/components/context/AboutVisual.tsx` (جدید، client).
- `src/app/globals.css` (کلاس‌های aurora/grid/noise/float و نسخه light).
- `src/lib/i18n/en.ts` (کلیدهای جدید `en.home.about`).
- در صورت نیاز `src/app/components/custom/boxView.tsx` دست‌نخورده بماند؛ فقط استفاده آن از Intro حذف شود.

### ۳.۸ معیار پذیرش
- [ ] در ۱۴۴۰px بخش دو ستونه و متعادل است؛ متن و کارت هم‌ارتفاع به نظر می‌رسند و فضای خالی عمودی آشکار ندارد.
- [ ] در ۳۹۰px هیچ overflow افقی نیست؛ دکمه‌ها زیر هم و کارت بعد از متن می‌آید.
- [ ] پس‌زمینه در تاریک و روشن دیده می‌شود اما خوانایی متن را کم نمی‌کند.
- [ ] hover/spotlight/tilt نرم است و روی لمس یا reduced-motion اجرا نمی‌شود.
- [ ] هیچ `text-center` یا `Ttlsec` وسط‌چین در این بخش نمانده است.
- [ ] همه متن‌ها از `en.ts` می‌آیند و `tsc`/`build` سبز است.

---

## ۴. تسک ۲ — مدال بازخورد فرم‌ها

### هدف
حذف کامل `alert` و جایگزینی با یک مدال واحد، دسترس‌پذیر و زیبا برای موفقیت و خطا؛ با حفظ مقادیر فرم در خطا و ریست فقط در موفقیت.

### ۴.۱ نصب و ساختار
```bash
npm install @headlessui/react@^2.2.0
```

- کامپوننت جدید: `src/app/components/custom/formFeedback.tsx` (`'use client'`).
- از `Dialog`، `DialogBackdrop`، `DialogPanel`، `DialogTitle` و `Transition` استفاده شود.
- تایپ state:

```ts
type Feedback = {
  kind: 'success' | 'error';
  title: string;
  message: string;
  detail?: string;
} | null;
```

- props: `feedback: Feedback`، `onClose: () => void`، `onRetry?: () => void`.
- `open={feedback !== null}`؛ `onClose` همیشه به parent وصل باشد.

### ۴.۲ ظاهر
- backdrop: `fixed inset-0 bg-slate-950/70 backdrop-blur-sm` با fade.
- پنل: `w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-white/10 bg-[#0b1020] p-6 sm:p-8 shadow-2xl`.
- موبایل: bottom sheet (`items-end sm:items-center`)؛ دسکتاپ: وسط صفحه.
- آیکون موفقیت: دایره emerald با check؛ خطا: دایره amber/red با علامت تعجب.
- عنوان `text-xl font-bold`، پیام `text-sm leading-7 text-gray-300`، جزئیات خطا در یک باکس کوچک `text-xs text-red-300 break-words`.
- دکمه اصلی gradient بنفش؛ دکمه ثانویه ghost.
- انیمیشن: opacity + translate-y + scale، duration ۲۰۰–۳۰۰ms؛ در reduced-motion فقط fade.
- هیچ gradient یا رنگ خارج از پالت فعلی سایت استفاده نشود.

### ۴.۳ رفتار
| حالت | چه اتفاقی می‌افتد | فرم |
| --- | --- | --- |
| موفقیت | مدال success با پیام فرم مربوطه | reset می‌شود؛ دکمه «Done» مدال را می‌بندد |
| خطای اعتبارسنجی سرور (۴۰۰) | مدال error با پیام قابل‌فهم | مقادیر حفظ می‌شوند؛ «Try again» مدال را می‌بندد و فوکوس را به فرم برمی‌گرداند |
| خطای شبکه/timeout | مدال error عمومی | مقادیر حفظ می‌شوند؛ «Try again» |
| کلیک دوباره | submit نادیده گرفته می‌شود | دکمه disabled و متن Sending |
| بستن با Escape/backdrop | مدال بسته می‌شود | در success فرم قبلاً reset شده؛ در error چیزی تغییر نکرده |

- `result.error` فقط اگر string بود نمایش داده شود؛ object/HTML خام نمایش داده نشود.
- `res.ok` و `result.success` هر دو بررسی شوند؛ پاسخ غیر JSON با `catch` به خطای عمومی تبدیل شود.
- `e.currentTarget` قبل از `await` در متغیر `form` ذخیره شود.
- اسکرول خودکار فعلی بعد از موفقیت حذف شود؛ مدال جای آن را می‌گیرد.

### ۴.۴ اتصال به سه فرم
- `src/app/components/custom/form.tsx`: حذف دو `alert`، افزودن state و مدال؛ حفظ `FormData` و endpoint.
- `src/app/(all page)/order-site/OrderForm.tsx`: حذف `alert`ها و state `done` inline؛ مدال success/error.
- `src/app/(all page)/consult/ConsultForm.tsx`: همان الگو.
- endpoint `/api/sendEmail` تغییر ساختاری لازم ندارد؛ فقط مصرف پاسخ یکسان شود.

### ۴.۵ کلیدهای en.ts
```ts
feedback: {
  successTitle: 'Message sent',
  successMessage: 'Thanks — your message is on its way. We usually reply within one business day.',
  errorTitle: 'Message not sent',
  errorMessage: 'Something went wrong while sending your message. Please try again, or contact us on Telegram.',
  tryAgain: 'Try again',
  done: 'Done',
}
```
- برای سفارش و مشاوره می‌توان پیام موفقیت اختصاصی زیر `en.order.form.feedback` و `en.consult.form.feedback` اضافه کرد؛ عنوان/دکمه‌ها مشترک بمانند.

### ۴.۶ دسترس‌پذیری
- `DialogTitle` واقعی داشته باشد و `aria-describedby` به پیام وصل شود.
- بعد از بستن، فوکوس به دکمه submit یا اولین فیلد فرم برگردد.
- دکمه بستن `aria-label` از `en.a11y.close` داشته باشد.
- رنگ و کنتراست در تم روشن بررسی شود؛ پنل روشن با `html.light` هماهنگ شود.

### ۴.۷ معیار پذیرش
- [ ] هیچ `alert(` یا `window.alert` در `src` نمانده است.
- [ ] موفقیت: مدال باز می‌شود، فرم reset شده و فوکوس درست برمی‌گردد.
- [ ] خطا: مدال باز می‌شود و مقادیر فرم دست‌نخورده می‌مانند.
- [ ] بستن با Escape، backdrop و دکمه کار می‌کند.
- [ ] در ۳۹۰px مدال bottom-sheet و در دسکتاپ centered است.
- [ ] `tsc` و `build` سبز؛ هیچ خطای hydration یا focus trap در کنسول نیست.

---

## ۵. تسک ۳ — معرفی شخصی در Team résumés

### هدف
تب `Team résumés` دیگر خالی نباشد: یک کارت معرفی کوتاه و باکلاس از سازنده، با CTA به GitHub، و سپس لیست رزومه‌ها (اگر وجود داشته باشد).

### ۵.۱ محتوا
کلید جدید زیر `en.home.showcase.resumes`:

```ts
aboutMe: {
  eyebrow: 'About me',
  name: 'WebLab City',
  role: 'Front-end developer behind WebLab City',
  bio: [
    'I build fast, accessible websites and web apps with Next.js, React and TypeScript — from the first sketch to the final deploy.',
    'I care about clean code, honest timelines and interfaces that feel effortless. When I am not shipping, I am probably breaking a layout on purpose to learn why it works.',
  ],
  focus: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WordPress'],
  status: 'Open to new projects',
  githubCta: 'View my GitHub',
  resumeNote: 'Résumés are being updated. Ask me for the latest PDF.',
}
```
- اگر نام واقعی و عکس نداریم، از مونوگرام `W` و نام برند استفاده شود؛ عکس stock یا آواتار جعلی ممنوع.
- جمله‌ها اول‌شخص و قابل اثبات باشند؛ ادعای سابقه یا عدد غیرواقعی اضافه نشود.

### ۵.۲ طراحی
- کارت معرفی بالای گرید رزومه‌ها، تمام‌عرض.
- قاب `relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 md:p-8`.
- یک خط گرادیان نازک در لبه بالا یا کنار؛ blob بنفش محو در گوشه.
- چیدمان `flex flex-col md:flex-row gap-6 md:items-center`.
- سمت چپ: مونوگرام ۸۰–۹۶px با حلقه گرادیانی و نقطه status.
- سمت راست: eyebrow، نام، role، دو پاراگراف، چیپ‌های focus و CTA.
- CTA: دکمه gradient با آیکون GitHub، `target="_blank"`، `rel="noopener noreferrer"`.
- اگر رزومه‌ای نیست، زیر کارت یک نوار باریک با متن `resumeNote` و CTA تماس نمایش داده شود؛ empty-state بزرگ فعلی حذف شود.
- اگر رزومه هست، همان کارت‌های دانلود فعلی زیر کارت معرفی بمانند.

### ۵.۳ اتصال به env
- لینک GitHub فقط از `social.githubUrl` خوانده شود.
- اگر env خالی بود، CTA مخفی شود (نه `href="#"`).
- متن `aria-label` شامل handle باشد.

### ۵.۴ فایل‌ها
- `src/app/components/custom/teamResumes.tsx`.
- `src/lib/i18n/en.ts`.
- `src/lib/social.ts` (تسک ۴).

### ۵.۵ معیار پذیرش
- [ ] تب Team résumés در حالت بدون PDF هم محتوای کامل و مرتب دارد.
- [ ] کارت در ۳۹۰px تک‌ستونه و در دسکتاپ افقی است و overflow ندارد.
- [ ] لینک GitHub دقیقاً از env می‌آید و در تب جدید باز می‌شود.
- [ ] رزومه‌های واقعی (اگر بعداً اضافه شوند) بدون تغییر رفتار دانلود می‌شوند.
- [ ] در تم روشن متن و حاشیه‌ها خوانا هستند.

---

## ۶. تسک ۴ — لینک‌های GitHub و Telegram از env

### هدف
حذف همه لینک‌ها و هندل‌های hard-code شده و خواندن آن‌ها فقط از یک فایل env و یک ماژول مشترک.

### ۶.۱ فایل‌ها
- `.env.local` (جدید، git-ignored): مقادیر واقعی.
- `.env.example` (جدید، قابل commit): نمونه بدون مقدار حساس.
- `.gitignore`: بعد از `.env*` خط `!.env.example` اضافه شود.
- `src/lib/social.ts` (جدید): تنها نقطه خواندن env.

> اگر کاربر اصرار دارد فایل دقیقاً `.env` باشد، همان محتوا در `.env` گذاشته شود؛ اما `.env.local` در Next اولویت دارد و برای مقادیر محلی توصیه می‌شود.

### ۶.۲ متغیرها
```bash
# GitHub profile
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-username
NEXT_PUBLIC_GITHUB_USERNAME=your-username

# Primary Telegram
NEXT_PUBLIC_TELEGRAM_URL=https://t.me/your-username
NEXT_PUBLIC_TELEGRAM_HANDLE=@your-username

# Optional second Telegram contact; leave empty to hide
NEXT_PUBLIC_TELEGRAM_ALT_URL=
NEXT_PUBLIC_TELEGRAM_ALT_HANDLE=
```

| متغیر | الزامی | توضیح |
| --- | --- | --- |
| `NEXT_PUBLIC_GITHUB_URL` | بله برای نمایش GitHub | فقط `http/https`؛ اسلش انتهایی حذف شود |
| `NEXT_PUBLIC_GITHUB_USERNAME` | خیر | اگر خالی باشد از segment آخر URL استخراج شود |
| `NEXT_PUBLIC_TELEGRAM_URL` | بله برای نمایش Telegram | لینک `t.me` |
| `NEXT_PUBLIC_TELEGRAM_HANDLE` | خیر | اگر خالی باشد از path استخراج و با `@` نرمال شود |
| `..._ALT_URL/HANDLE` | خیر | برای هندل دوم فعلی؛ اگر خالی باشد مخفی شود |

### ۶.۳ API ماژول
```ts
export type SocialContact = { url: string; handle: string };

export type SocialLinks = {
  githubUrl: string;
  githubUsername: string;
  telegram: SocialContact | null;
  telegramAlt: SocialContact | null;
  telegramContacts: SocialContact[];
};

export const social: SocialLinks;
```
- URLها با `new URL` اعتبارسنجی شوند؛ پروتکل غیر `http/https` رد شود.
- handle با `startsWith('@')` نرمال شود؛ فاصله‌ها trim شوند.
- اگر URL خالی/نامعتبر بود، مقدار `null` برگردد و UI آن را مخفی کند؛ هرگز `#` جای لینک واقعی نباشد.
- این ماژول چون `NEXT_PUBLIC` است هم در server و هم client قابل import است.

### ۶.۴ نقشه جایگزینی
| فایل | مورد |
| --- | --- |
| `src/app/components/context/HeroSection.tsx` | دو `IconBtn` GitHub/Telegram؛ conditional render |
| `src/app/components/context/footer.tsx` | لیست تماس، CTA تلگرام، آیکون‌های پایین، حذف هندل‌های تکراری |
| `src/app/components/custom/form.tsx` | `TelegramBanner` و `FormContact`؛ primary + alt اختیاری |
| `src/app/components/custom/teamResumes.tsx` | CTA گیت‌هاب معرفی |
| `src/lib/i18n/en.ts` | حذف `by smy_shadow`؛ متن عمومی «Built by WebLab City» یا تابع با نام env |

- لینک ریپازیتوری پروژه‌ها در `src/data/projects.ts` (`github.com/smystm/...`) جزو لینک پروفایل نیست و دست‌نخورده می‌ماند؛ فقط پروفایل اصلی از env خوانده می‌شود.
- هندل‌های قدیمی (`smy_shadow`، `itsnobdy`، `smystm`) نباید در متن یا aria باقی بمانند؛ به‌جز URL ریپازیتوری‌های پروژه.

### ۶.۵ رفتار وقتی env خالی است
- GitHub: آیکون‌ها و CTA مخفی؛ هیچ لینک شکسته‌ای رندر نشود.
- Telegram: بنر/کارت مخفی؛ فرم همچنان با ایمیل کار کند.
- در production اگر URL نامعتبر باشد، build نباید crash کند؛ فقط آن لینک حذف شود.

### ۶.۶ معیار پذیرش
- [ ] لینک GitHub در Hero، Footer، فرم و Team résumés یکسان و از env است.
- [ ] تلگرام اصلی و اختیاری از env می‌آیند؛ هندل دوم با خالی‌بودن env مخفی می‌شود.
- [ ] هیچ `href="https://t.me/..."` یا `https://github.com/smystm` برای پروفایل در کامپوننت‌ها نمانده است.
- [ ] `.env.local` در git status نیست و `.env.example` هست.
- [ ] تغییر env + rebuild لینک‌ها را عوض می‌کند.

---

## ۷. ترتیب اجرا و checkpointها

| ترتیب | تسک | وابستگی |
| ---: | --- | --- |
| 1 | زیرساخت env و `src/lib/social.ts` | ندارد |
| 2 | بازطراحی Intro | ندارد (می‌تواند موازی باشد) |
| 3 | مدال فرم‌ها | ندارد |
| 4 | معرفی شخصی Team résumés | تسک ۱ (env) |

**Checkpoint بعد از تسک ۱:** `tsc` سبز؛ لینک‌های Hero/Footer/Form از env؛ هیچ هندل hard-code در UI.

**Checkpoint بعد از تسک ۲ و ۳:** Intro در ۳۹۰/۸۱۶/۱۴۴۰ و تم روشن/تیره؛ هیچ overflow؛ هر سه فرم success/error؛ هیچ alert.

**Checkpoint بعد از تسک ۴:** کارت معرفی و CTA GitHub؛ حالت بدون رزومه؛ لینک از env.

**Checkpoint نهایی:** `npx tsc --noEmit`، `npm run build`، بازبینی چشمی، `grep` فارسی/alert، و بررسی کنسول.

---

## ۸. تست دستی

| مورد | روش |
| --- | --- |
| Intro | ۳۹۰/۸۱۶/۱۴۴۰، روشن/تیره، hover و لمس؛ بررسی overflow با `document.documentElement.scrollWidth` |
| Modal success | intercept پاسخ `/api/sendEmail` با `{ success: true }` در DevTools/Playwright |
| Modal error | پاسخ ۵۰۰ یا offline؛ بررسی حفظ مقادیر و دکمه Try again |
| Escape/backdrop | بستن مدال و برگشت فوکوس |
| Team résumés | تب `no`؛ لینک GitHub؛ خالی‌بودن رزومه‌ها |
| Env | تغییر موقت `.env.local` و restart؛ بررسی لینک‌ها |
| A11y | Tab navigation، screen reader labels، `aria-modal` |

---

## ۹. ریسک‌ها و نکات
- **متغیر env در build:** `NEXT_PUBLIC_*` پس از build ثابت می‌شود؛ برای تغییر در production باید دوباره deploy شود.
- **Headless UI و React 19:** قبل از نصب، سازگاری نسخه را با `npm view @headlessui/react peerDependencies` بررسی کن.
- **مدال و فرم:** بعد از `await`، `e.currentTarget` در دسترس نیست؛ reference فرم را قبل از await بگیر.
- **حرکت زیاد:** افکت‌های Intro باید در reduced-motion و لمس خاموش شوند؛ وگرنه تجربه موبایل آزاردهنده می‌شود.
- **تم روشن:** aurora و شیشه‌ای‌ها در light mode باید opacity کمتری داشته باشند؛ روی متن تست کنتراست انجام شود.
- **متن انگلیسی:** headline و CTAها در ۳۹۰px ممکن است بشکنند؛ `leading` و `max-w` را تست کن.
- **معرفی شخصی:** هیچ ادعای سابقه/عدد/مشتری بدون تأیید کاربر اضافه نشود.
- **لینک‌های پروژه:** `repos` پروژه‌ها را با پروفایل env اشتباه نگیر؛ آن‌ها محتوای پروژه‌اند.

---

## ۱۰. Definition of Done
- [ ] IntroSection بازطراحی شده و از `en.home.about` جدید می‌خواند.
- [ ] پس‌زمینه aurora/grid/noise + کارت بصری تعاملی در روشن/تیره و موبایل درست است.
- [ ] هیچ `alert` در `src` نمانده و هر سه فرم مدال success/error دارند.
- [ ] مدال دسترس‌پذیر است و مقادیر خطا را حفظ می‌کند.
- [ ] Team résumés کارت معرفی + CTA GitHub دارد و empty-state بزرگ حذف شده است.
- [ ] GitHub/Telegram فقط از `.env.local` و `src/lib/social.ts` خوانده می‌شوند.
- [ ] `.env.example` ثبت شده و `.env.local` ignore است.
- [ ] `npx tsc --noEmit` و `npm run build` سبزند.
- [ ] هیچ کاراکتر فارسی/رقم فارسی جدیدی در `src` اضافه نشده است.