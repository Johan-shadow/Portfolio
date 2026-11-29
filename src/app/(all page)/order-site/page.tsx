import type { Metadata } from 'next';
import Section from '@/app/components/ui/section';
import Title from '../../components/custom/title';
import Badges from '../../components/custom/badges';
import LinkBtn from '../../components/custom/linkBtn';
import { FormContact, FormTtl } from '../../components/custom/form';
import OrderForm from './OrderForm';

export const metadata: Metadata = {
  title: 'سفارش سایت | وب لب سیتی',
  description: 'سفارش طراحی سایت اختصاصی یا وردپرسی؛ از ایده تا تحویل همراه شما هستیم',
};

const highlights = [
  {
    title: 'کدنویسی اختصاصی',
    desc: 'با Next.js و TypeScript؛ سریع، مقیاس‌پذیر و دقیقاً مطابق نیاز شما.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></svg>
    ),
    tags: ['Next.js', 'TypeScript'],
  },
  {
    title: 'وردپرس و المنتور',
    desc: 'سایتی تمیز و اقتصادی که خودتان به‌راحتی محتوایش را مدیریت می‌کنید.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /></svg>
    ),
    tags: ['WordPress', 'Elementor'],
  },
  {
    title: 'تحویل شفاف',
    desc: 'زمان‌بندی مرحله‌ای، پیش‌فاکتور واضح و گزارش پیشرفت در طول کار.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M20 6 9 17l-5-5" /></svg>
    ),
    tags: ['مشاوره رایگان', 'پشتیبانی'],
  },
];

const siteTypes = [
  {
    title: 'سایت شرکتی و معرفی',
    desc: 'معرفی خدمات، تیم و نمونه‌کارها؛ مناسب شرکت‌ها، کلینیک‌ها و کسب‌وکارهای خدماتی که اعتمادسازی برایشان مهم است.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" /><path d="M9 9h.01" /><path d="M9 13h.01" /><path d="M9 17h.01" /></svg>
    ),
    meta: 'معمولاً ۵ تا ۱۰ صفحه',
  },
  {
    title: 'فروشگاه اینترنتی',
    desc: 'سبد خرید، پرداخت آنلاین، مدیریت محصول و پنل مشتری؛ با اتصال به درگاه بانکی و پنل مدیریت ساده.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
    ),
    meta: 'درگاه پرداخت + پنل مدیریت',
  },
  {
    title: 'سایت شخصی و نمونه‌کار',
    desc: 'رزومه، پروژه‌ها و راه‌های ارتباطی؛ مناسب برنامه‌نویسان، طراحان و فریلنسرها که می‌خواهند حرفه‌ای دیده شوند.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><circle cx="12" cy="8" r="4" /><path d="M16 8" /><path d="M20 21a8 8 0 1 0-16 0" /></svg>
    ),
    meta: 'معمولاً ۱ تا ۴ صفحه',
  },
  {
    title: 'لندینگ و کمپین',
    desc: 'صفحه فرودی تک‌منظوره برای معرفی محصول، کمپین تبلیغاتی یا جمع‌آوری لید؛ سریع آماده می‌شود و مستقیم به هدف می‌رسد.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 1.5-4.5c1.62-2.44 4.42-4 6.5-4 1 0 1.75.25 2.5.5" /><path d="M12 15v5s3.03-.55 4.5-1.5c2.44-1.62 4-4.42 4-6.5 0-1-.25-1.75-.5-2.5" /></svg>
    ),
    meta: '۱ صفحه، تحویل سریع',
  },
  {
    title: 'وبلاگ و رسانه',
    desc: 'چیدمان مقاله‌های خوانا، دسته‌بندی و جست‌وجو؛ برای تیم‌هایی که با محتوا رشد می‌کنند.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" /><path d="m7 21 5-5 5 5" /></svg>
    ),
    meta: 'پنل انتشار محتوا',
  },
  {
    title: 'سامانه و پنل اختصاصی',
    desc: 'داشبورد مدیریتی، ثبت کاربر، سطوح دسترسی و گزارش‌گیری؛ برای فرآیندهای داخلی کسب‌وکار شما.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>
    ),
    meta: 'بر اساس شرح نیاز',
  },
];

const deliverables = [
  {
    title: 'طراحی اختصاصی مطابق برند شما',
    desc: 'چیدمان، رنگ و تایپوگرافی بر اساس هویت کسب‌وکار شماست؛ قالب تکراری عمومی تحویل نمی‌دهیم.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg>
    ),
  },
  {
    title: 'ریسپانسیو روی همه صفحه‌ها',
    desc: 'موبایل، تبلت و دسکتاپ با تست واقعی؛ بیش از نیمی از بازدیدهای ایران موبایلی است.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect x="2" y="3" width="14" height="11" rx="2" /><path d="M6 21h6" /><path d="M9 17v4" /><rect x="17" y="8" width="5" height="11" rx="1" /></svg>
    ),
  },
  {
    title: 'سئو پایه و سرعت',
    desc: 'ساختار سئوی فنی، متاها، تصاویر بهینه و نمره خوب در PageSpeed؛ سایت‌تان دیده‌شدنی باشد.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="m8 6-6 6 6 6" /><path d="m16 18 6-6-6-6" /><path d="m13.5 4-3 16" /></svg>
    ),
  },
  {
    title: 'پنل مدیریت و آموزش',
    desc: 'برای وردپرس، پنل مدیریت با آموزش ویدیویی؛ بتوانید خودتان محتوا و محصولات را به‌روز کنید.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" /><path d="m9 9 2 2 4-4" /></svg>
    ),
  },
  {
    title: 'دیتای کامل و مالکیت واقعی',
    desc: 'کد، دامنه و هاست به نام خودتان ثبت می‌شود؛ هیچ‌وقت گروگان پروژه نمی‌شوید.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
    ),
  },
  {
    title: 'پشتیبانی بعد از تحویل',
    desc: 'دوره‌ای از پشتیبانی رایگان برای رفع اشکال و پاسخ به سوالات بعد از راه‌اندازی.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg>
    ),
  },
];

const techApproach = [
  {
    title: 'Next.js و TypeScript',
    desc: 'برای پروژه‌های اختصاصی؛ رندر سریع، امنیت تایپ و تجربه کاربری روان.',
  },
  {
    title: 'Tailwind CSS',
    desc: 'استایل‌نویسی تمیز و یکدست که بعداً هر توسعه‌دهنده‌ای بتواند ادامه دهد.',
  },
  {
    title: 'PostgreSQL و Prisma',
    desc: 'برای سامانه‌ها و پنل‌های دیتامحور؛ دیتای ساخت‌یافته و امن.',
  },
  {
    title: 'WordPress و Elementor',
    desc: 'برای سایت‌های محتوامحور با بودجه اقتصادی؛ مدیریتی که خودتان بلد باشید.',
  },
  {
    title: 'Vercel و هاست ایرانی',
    desc: 'انتخاب میزبان بر اساس مخاطب شما؛ سرعت واقعی برای کاربر ایرانی.',
  },
  {
    title: 'Git و تحویل شفاف',
    desc: 'کد تحت کنترل نسخه؛ در پایان پروژه، همه‌چیز تحویل شماست.',
  },
];

const reasons = [
  {
    title: 'قیمت از روز اول شفاف است',
    desc: 'پیش‌فاکتور با جزئیات همه اقلام؛ چیزی که در میانه پروژه «سرویس اضافه» نمی‌شود مگر خودتان بخواهید.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M11 4h2" /><path d="M12 2v20" /><path d="M6 8a4 4 0 0 1 4-4h5a3 3 0 0 1 0 6H8" /><path d="M6 16a4 4 0 0 0 4 4h5a3 3 0 0 0 0-6H8" /></svg>
    ),
  },
  {
    title: 'گفت‌وگو با کسی که کد می‌زند',
    desc: 'بدون واسطه فروش؛ سوالات فنی و بیزینسی شما مستقیم با توسعه‌دهنده پروژه مطرح می‌شود.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M7 19a5 5 0 0 1-5-5v-2a4 4 0 0 1 4-4h.5" /><path d="M17 19a5 5 0 0 0 5-5v-2a4 4 0 0 0-4-4h-.5" /><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" /><path d="M12 17v3" /></svg>
    ),
  },
  {
    title: 'تحویل مرحله‌ای و قابل بررسی',
    desc: 'در هر مرحله لینک پیش‌نمایش می‌گیرید؛ بازخوردتان قبل از مرحله بعد اعمال می‌شود، نه در انتها.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" /></svg>
    ),
  },
  {
    title: 'کد تمیز و قابل تحویل',
    desc: 'کدی که می‌نویسیم خوانا و استاندارد است؛ اگر روزی تیم دیگری گرفتید، کسی سرگردان نمی‌شود.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></svg>
    ),
  },
];

const steps = [
  { title: 'ثبت سفارش', desc: 'فرم را پر می‌کنید و نوع کسب‌وکار و بودجه‌تان را می‌گویید.' },
  { title: 'گفت‌وگو و پیش‌فاکتور', desc: 'نیاز دقیق، زمان‌بندی و هزینه را شفاف مشخص می‌کنیم.' },
  { title: 'طراحی و توسعه', desc: 'با لینک پیش‌نمایش مرحله‌ای، سایت شما ساخته می‌شود.' },
  { title: 'تحویل و پشتیبانی', desc: 'آموزش مدیریت، تحویل کامل کد و دوره پشتیبانی رایگان.' },
];

const stepIcons = [
  <svg key="s1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>,
  <svg key="s2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>,
  <svg key="s3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
  <svg key="s4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M20 6 9 17l-5-5" /></svg>,
];

const faq = [
  {
    q: 'ساخت یک سایت معمولاً چقدر طول می‌کشد؟',
    a: 'لندینگ‌ها معمولاً ۱ تا ۲ هفته، سایت شرکتی ۳ تا ۶ هفته و فروشگاه‌ها و سامانه‌ها بسته به امکانات ۶ هفته به بعد. زمان دقیق در پیش‌فاکتور قبل از شروع مشخص می‌شود و به تعهد ما نوشته می‌شود.',
  },
  {
    q: 'قیمت‌گذاری چطور انجام می‌شود؟',
    a: 'بر اساس تعداد صفحات، امکانات اختصاصی (مثل درگاه پرداخت یا پنل کاربری) و مسیر فنی (کدنویسی یا وردپرس). پیش‌فاکتور ردیف‌به‌ردیف است؛ چیزی که در آن نباشد به قیمت اضافه نمی‌شود.',
  },
  {
    q: 'بعد از تحویل، اگر مشکلی پیش بیاید چه؟',
    a: 'دوره پشتیبانی رایگان بعد از تحویل داریم؛ رفع اشکالات فنی و پاسخ به سوالات مدیریتی. برای تغییرات گسترده جدید، پروژه جداگانه با برآورد شفاف تعریف می‌شود.',
  },
  {
    q: 'خودم می‌توانم محتوای سایت را تغییر دهم؟',
    a: 'بله. سایت‌های وردپرسی پنل مدیریت با آموزش ویدیویی دارند و برای پروژه‌های اختصاصی، در صورت نیاز بخش مدیریت محتوا طراحی می‌شود؛ به هر حال محتوای روزمره در دست خودتان باشد.',
  },
  {
    q: 'هاست و دامنه به نام کیست؟',
    a: 'به نام شما. از روز اول همه‌چیز با حساب خودتان ثبت می‌شود؛ کد، هاست، دامنه و دیتابیس در پایان پروژه کامل تحویل داده می‌شود.',
  },
  {
    q: 'اگر قبلاً مشاوره نگرفته‌ام، مستقیم می‌توانم سفارش دهم؟',
    a: 'بله، فرم سفارش مستقل است. اگر نیاز شما مبهم باشد، قبل از پیش‌فاکتور یک جلسه مشاوره کوتاه رایگان برای شفاف‌شدن جزئیات می‌گذاریم.',
  },
];

export default function OrderSite() {
  return (
    <div className="order-site">
      <Section className="max-w-[1440px] py-16 md:py-24" id="order">
        <div className="w-full flex flex-col gap-15 lg:gap-24">

          {/* ── Hero: copy right, package cards left (RTL) ─────────────────── */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
            <div className="flex flex-col gap-6 text-right" data-aos="fade-up">
              <Badges
                className="flex gap-2 bg-black/40 backdrop-blur-xl sm:py-2.5"
                classText="bg-gradient-to-l from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-[.7rem] sm:text-[.9rem] font-medium"
                title="الان وقتشه سفارش بدی"
                isBgradient={true}
              />
              <Title topTtl="سفارش" subTtl="طراحی سایت" />
              <p className="text-sm leading-9 text-gray-300 md:text-base lg:text-lg">
                فرقی نمی‌کند یک کسب‌وکار نوپا باشید یا یک برند در حال رشد؛ ما سایت شما را از صفر تا صد می‌سازیم.
                می‌توانید کدنویسی اختصاصی با Next.js را انتخاب کنید یا یک سایت تمیز و اقتصادی با وردپرس و المنتور داشته باشید.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <LinkBtn titleBtn="شروع ثبت سفارش" isgradient={true} href="#order-form" classParent="w-full sm:w-auto">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                </LinkBtn>
                <LinkBtn titleBtn="مشاوره قبل از سفارش" href="/consult" classParent="w-full sm:w-auto" />
              </div>

              <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
                {[
                  { value: '+۱۰', label: 'پروژه تحویل‌شده' },
                  { value: '< ۱', label: 'روز تا اولین پاسخ' },
                  { value: '۱۰۰٪', label: 'تحویل شفاف' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-lg transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.08]"
                  >
                    <p className="text-2xl font-extrabold text-white md:text-3xl">{stat.value}</p>
                    <p className="mt-1 text-xs text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4" data-aos="fade-up">
              {highlights.map((item, index) => (
                <article
                  key={item.title}
                  className="group relative flex items-start gap-4 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-5 backdrop-blur-lg transition-all duration-300 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 md:p-6"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-[#a78bfa] transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-gray-100">{item.title}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="english-font rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-gray-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-gray-400">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* ── Site types ─────────────────────────────────────────────────── */}
          <section className="w-full" data-aos="fade-up">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">
              چه نوع سایتی <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">می‌خواهید بسازید؟</span>
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
              هر نوع سایت، مسیر و امکانات خودش را دارد؛ نوع پروژه‌تان را در فرم پایین انتخاب کنید
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {siteTypes.map((item, index) => (
                <article
                  key={item.title}
                  className="group flex h-full flex-col rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10"
                  data-aos="fade-up"
                  data-aos-delay={index * 60}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 text-[#a78bfa] ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                      {item.icon}
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] text-gray-400">{item.meta}</span>
                  </div>
                  <h3 className="mt-4 font-bold text-gray-100">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-400">{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ── Ordering process with rotating gradient outline ────────────── */}
          <section className="w-full" data-aos="fade-up">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">
              مسیر سفارش، <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">قدم‌به‌قدم</span>
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
              از فرم تا تحویل، چهار مرحله شفاف با گزارش پیشرفت
            </p>

            <div className="steps-glow relative mx-auto max-w-[1200px] rounded-[2rem] p-[1.5px]">
              <div className="relative rounded-[calc(2rem-1.5px)] bg-[#111827]/95 p-5 backdrop-blur-xl md:p-8">
                <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                  <span aria-hidden="true" className="pointer-events-none absolute right-[12%] top-[3.4rem] hidden h-px w-[76%] bg-gradient-to-l from-[#4f52c9]/40 via-[#8644c5]/40 to-[#4f52c9]/40 lg:block" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-[2rem] right-[2.05rem] top-[2rem] w-px bg-gradient-to-b from-[#4f52c9]/40 via-[#8644c5]/40 to-[#4f52c9]/40 lg:hidden" />

                  {steps.map((step, index) => (
                    <li key={step.title} className="relative z-10" data-aos="fade-up" data-aos-delay={index * 100}>
                      <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-purple-500/10 md:p-6">
                        <div className="flex items-center justify-between">
                          <div className="step-badge flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/40 to-[#8644c5]/40 text-white ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:scale-105">
                            {stepIcons[index]}
                          </div>
                          <span className="text-3xl font-black leading-none text-white/10 transition-colors duration-300 group-hover:text-white/20">
                            {['۱', '۲', '۳', '۴'][index]}
                          </span>
                        </div>
                        <h3 className="mt-4 font-bold text-gray-200">{step.title}</h3>
                        <p className="mt-1.5 text-xs leading-6 text-gray-400 md:text-sm">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* ── Deliverables ───────────────────────────────────────────────── */}
          <section className="w-full" data-aos="fade-up">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">
              با سفارش سایت، چه چیزهایی <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">دریافت می‌کنید</span>
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
              تحویل ما فقط «یک سایت» نیست؛ یک پکیج کامل آماده کار
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {deliverables.map((item, index) => (
                <article
                  key={item.title}
                  className="group flex items-start gap-4 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-5 backdrop-blur-lg transition-all duration-300 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 md:p-6"
                  data-aos="fade-up"
                  data-aos-delay={index * 60}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-[#a78bfa] transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-100">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-gray-400">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── Tech & approach ────────────────────────────────────────────── */}
          <section className="relative w-full" data-aos="fade-up">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-l from-[#141a2e] via-[#171531] to-[#1d1935] p-6 md:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-10 h-72 w-72 rounded-full bg-[#6366f1]/10 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-[#a855f7]/10 blur-3xl" />
              <div className="relative">
                <h2 className="text-center text-2xl font-bold text-gray-100 md:text-3xl">
                  فناوری‌ها و <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">رویکرد توسعه</span>
                </h2>
                <p className="mx-auto mt-2 mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
                  ابزار درست برای پروژه درست؛ نه همیشه همان یک چارچوب
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {techApproach.map((item, index) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.06]"
                      data-aos="fade-up"
                      data-aos-delay={index * 40}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#a78bfa]">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div>
                        <h3 className="english-font text-sm font-bold text-gray-200">{item.title}</h3>
                        <p className="mt-1 text-xs leading-6 text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── Why choose us ──────────────────────────────────────────────── */}
          <section className="w-full" data-aos="fade-up">
            <h2 className="mb-8 text-center text-2xl font-bold text-gray-100 md:text-3xl">
              چرا این تیم را انتخاب کنید؟
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {reasons.map((item, index) => (
                <article
                  key={item.title}
                  className="group relative flex h-full flex-col rounded-3xl border border-white/5 bg-gray-900/50 p-5 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-gray-900/70 md:p-6"
                  data-aos="fade-up"
                  data-aos-delay={index * 70}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 text-[#a78bfa] ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                    {item.icon}
                  </div>
                  <h3 className="mt-4 font-bold text-gray-100">{item.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-gray-400 md:text-sm">{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ── FAQ ────────────────────────────────────────────────────────── */}
          <section className="w-full" data-aos="fade-up">
            <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">
              سوالات <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">پرتکرار سفارش</span>
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
              درباره قیمت، زمان‌بندی، نگهداری و تحویل
            </p>
            <div className="mx-auto flex max-w-3xl flex-col gap-3">
              {faq.map((item, index) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 open:border-purple-500/40 open:bg-white/[0.07] hover:border-white/20"
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-medium text-gray-100 md:text-base [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition-all duration-300 group-open:bg-[#6366f1]/20 group-open:text-[#a78bfa]">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </summary>
                  <p className="px-5 pb-4 text-sm leading-8 text-gray-400">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ── Final CTA ──────────────────────────────────────────────────── */}
          <section className="relative w-full" data-aos="fade-up">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-l from-[#181d33] via-[#1a1730] to-[#231a38] p-8 text-center md:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#6366f1]/20 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#a855f7]/20 blur-3xl" />
              <div className="relative flex flex-col items-center gap-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-[#a78bfa] ring-1 ring-inset ring-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m16 13-2 2-4-4" /><path d="m10 15-1 5 2-1 2 1-1-5" /></svg>
                </span>
                <h2 className="max-w-2xl text-2xl font-bold leading-relaxed text-gray-100 md:text-3xl">
                  پروژه سایت شما، <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">از همین فرم شروع می‌شود</span>
                </h2>
                <p className="max-w-xl text-sm leading-8 text-gray-400 md:text-base">
                  همین حالا فرم را پر کنید؛ کمتر از یک روز کاری پیش‌فاکتور و زمان‌بندی دقیق پروژه‌تان را دریافت می‌کنید.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <LinkBtn titleBtn="شروع ثبت سفارش" isgradient={true} href="#order-form" classParent="w-full sm:w-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                  </LinkBtn>
                  <LinkBtn titleBtn="دیدن نمونه‌کارها" href="/projects" classParent="w-full sm:w-auto" />
                </div>
              </div>
            </div>
          </section>

          {/* ── Order form + contact panel ─────────────────────────────────── */}
          <section id="order-form" className="grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr]" data-aos="fade-up">
            <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:p-8" data-aos="zoom-in">
              <div className="mb-1 flex flex-col gap-1">
                <h3 className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
                  شروع پروژه شما
                </h3>
                <p className="text-sm text-gray-400">قدم اول را بردارید، بقیه‌اش با ما</p>
              </div>
              <OrderForm />
            </div>

            <aside className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:p-8" data-aos="fade-up">
              <FormTtl />
              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <p className="flex items-start gap-2.5 leading-7">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  معمولاً در کمتر از یک روز کاری پاسخ می‌دهیم.
                </p>
                <p className="flex items-start gap-2.5 leading-7">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  مشاوره اولیه رایگان است و سفارش را ملزم نمی‌کند.
                </p>
                <p className="flex items-start gap-2.5 leading-7">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
                  اطلاعات پروژه شما محرمانه می‌ماند.
                </p>
              </div>
              <hr className="mt-auto border-white/10" />
              <FormContact />
            </aside>
          </section>

        </div>
      </Section>
    </div>
  );
}
