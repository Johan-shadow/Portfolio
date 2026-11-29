import type { Metadata } from "next"
import Section from "@/app/components/ui/section"
import Title from "../../components/custom/title"
import Badges from "../../components/custom/badges"
import LinkBtn from "../../components/custom/linkBtn"
import { FormContact, FormTtl } from "../../components/custom/form"
import ConsultForm from "./ConsultForm"

export const metadata: Metadata = {
   title: "مشاوره رایگان | وب لب سیتی",
   description: "مشاوره رایگان طراحی سایت: انتخاب بین کدنویسی اختصاصی و وردپرس، برآورد هزینه و زمان",
}

const topics = ["سایت شرکتی و معرفی", "فروشگاه اینترنتی", "لندینگ و کمپین", "سئو و سرعت", "پشتیبانی و توسعه"]

const heroHighlights = [
   {
      title: "تحلیل نیاز شما",
      desc: "می‌فهمیم دقیقاً به چه سایتی نیاز دارید؛ حتی اگر خودتان مطمئن نباشید.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
         </svg>
      ),
   },
   {
      title: "معرفی بهترین مسیر",
      desc: "کدنویسی اختصاصی یا وردپرس؛ صادقانه می‌گوییم کدام به نفع شماست.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
            <path d="M12 2v4" />
            <path d="m16 6-4 4-4-4" />
            <path d="M20 16a8 8 0 1 0-16 0" />
            <path d="M20 16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3" />
         </svg>
      ),
   },
   {
      title: "برآورد شفاف",
      desc: "زمان و هزینه حدودی را همان‌جا می‌گوییم؛ بدون عدد مبهم.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
         </svg>
      ),
   },
]

const outcomes = [
   {
      title: "تصمیم روشن برای ساخت سایت",
      desc: "در پایان جلسه دقیقاً می‌دانید مسیرتان چیست: کدنویسی اختصاصی، وردپرس یا شاید فعلاً هیچ‌کدام. بدون شک و «شاید بعداً».",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M9 11l3 3 8-8" />
            <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
         </svg>
      ),
   },
   {
      title: "برآورد واقعی زمان و هزینه",
      desc: "یک بازه زمانی و بودجه واقع‌بینانه بر اساس نیاز واقعی شما؛ نه قیمت‌های کلی و تبلیغاتی که بعداً دوبرابر می‌شوند.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
         </svg>
      ),
   },
   {
      title: "چک‌لیست صفحات و امکانات",
      desc: "فهرست دقیق صفحات، امکانات و اولویت‌هایی که سایت شما واقعاً لازم دارد؛ می‌توانید از آن برای مقایسه با هر تیمی استفاده کنید.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M8 6h13" />
            <path d="M8 12h13" />
            <path d="M8 18h13" />
            <path d="m3 6 1 1 2-2" />
            <path d="m3 12 1 1 2-2" />
            <path d="m3 18 1 1 2-2" />
         </svg>
      ),
   },
   {
      title: "ریسک‌های رایج روی میز",
      desc: "اشتباهاتی که اکثر کسب‌وکارها قبل از سفارش سایت مرتکب می‌شوند را همان‌جا مرور می‌کنیم تا هزینه‌شان را شما ندهید.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
         </svg>
      ),
   },
]

const audiences = [
   {
      title: "کسب‌وکار تازه‌تأسیس",
      desc: "برای اولین سایت‌تان بودجه محدودی دارید و نمی‌خواهید پول‌تان را برای امکاناتی که به کارتان نمی‌آید بدهید.",
   },
   {
      title: "برند در حال رشد",
      desc: "سایت فعلی‌تان جواب نمی‌دهد یا کافی نیست و می‌خواهید مسیر ارتقای درستی را انتخاب کنید.",
   },
   {
      title: "صاحبان ایده و استارتاپ‌ها",
      desc: "ایده‌ای در ذهن دارید و قبل از هر تصمیمی می‌خواهید بفهمید پیاده‌سازی‌اش چقدر واقع‌بینانه است.",
   },
   {
      title: "کسانی که قبلاً تجربه تلخ داشته‌اند",
      desc: "پروژه‌تان نیمه‌کاره مانده یا نتیجه مورد انتظار را نداشته و می‌خواهید این‌بار درست شروع کنید.",
   },
]

const coverage = [
   "انتخاب بین کدنویسی اختصاصی و وردپرس",
   "تحلیل کسب‌وکار و رقبا",
   "اولویت‌بندی صفحات و امکانات",
   "برآورد زمان‌بندی و بودجه",
   "سئو پایه و سرعت سایت",
   "هاست، دامنه و زیرساخت",
   "نگهداری و پشتیبانی بعد از تحویل",
   "پرسش‌های فنی هر مرحله پروژه",
]

const benefits = [
   {
      title: "بدون تعهد و بدون فشار",
      desc: "مشاوره ما ابزار فروش نیست؛ اگر مسیر درست شما «فعلاً سایت نساز» باشد، صادقانه همین را می‌گوییم.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
         </svg>
      ),
   },
   {
      title: "پاسخ صادقانه، نه تشریفات",
      desc: "به جای اصطلاحات فنی، توضیح می‌دهیم هر تصمیم چه اثری روی بودجه، سرعت و نتیجه نهایی شما دارد.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
         </svg>
      ),
   },
   {
      title: "صرفه‌جویی در وقت و پول",
      desc: "یک جلسه ۳۰ دقیقه‌ای می‌تواند جلوی ماه‌ها مسیر اشتباه و هزینه‌های اضافه را بگیرد.",
      icon: (
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
            <path d="m8 2 1.88 1.88" />
            <path d="M14.12 3.88 16 2" />
            <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
            <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6z" />
            <path d="M12 20v-9" />
            <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
            <path d="M6 13.12H3" />
            <path d="M21 5c0 2.1-1.6 3.8-3.53 4" />
            <path d="M21 13.12h-3" />
         </svg>
      ),
   },
]

const steps = [
   { title: "ثبت درخواست", desc: "فرم کوتاه را پر می‌کنید و نوع کسب‌وکارتان را می‌گویید." },
   { title: "هماهنگی جلسه", desc: "کمتر از یک روز کاری بعد، برای تعیین وقت جلسه پیام می‌دهیم." },
   { title: "جلسه مشاوره", desc: "۳۰ تا ۴۵ دقیقه گفت‌وگوی مشخص درباره نیاز، بودجه و مسیر." },
   { title: "خلاصه و پیشنهاد", desc: "جمع‌بندی جلسه و پیشنهاد مرحله بعد را کتبی دریافت می‌کنید." },
]

const stepIcons = [
   <svg key="s1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
   </svg>,
   <svg key="s2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
   </svg>,
   <svg key="s3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
   </svg>,
   <svg key="s4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="m9 15 2 2 4-4" />
   </svg>,
]

const faq = [
   { q: "مشاوره واقعاً رایگان است؟", a: "بله؛ جلسه اول کامل رایگان است و هیچ تعهدی برای سفارش ایجاد نمی‌کند. اگر مسیر دیگری برای شما مناسب‌تر باشد، همان را پیشنهاد می‌دهیم." },
   { q: "چقدر طول می‌کشد جواب بگیرم؟", a: "معمولاً در کمتر از یک روز کاری برای هماهنگی وقت جلسه با شما در ارتباط هستیم؛ پیام تلگرام یا ایمیل که بفرستید سریع‌تر." },
   {
      q: "اگر ندانم چه سایتی می‌خواهم چه؟",
      a: "کافی است کسب‌وکارتان را توضیح دهید. بخش اصلی جلسه مشاوره همین است: با چند سوال مشخص، نیاز واقعی شما را به صفحه و امکانات قابل اجرا ترجمه می‌کنیم.",
   },
   { q: "جلسه مشاوره چطور برگزار می‌شود؟", a: "به انتخاب شما: تماس تلفنی، تماس تصویری یا پیام‌محور در تلگرام. برای کسب‌وکارهای قم امکان جلسه حضوری هم وجود دارد." },
   { q: "بعد از مشاوره چه اتفاقی می‌افتد؟", a: "یک خلاصه کتبی از جلسه و پیشنهاد مرحله بعد دریافت می‌کنید. اگر خواستید ادامه دهید، همین خلاصه مبنای پیش‌فاکتور و زمان‌بندی پروژه می‌شود." },
]

export default function Consult() {
   return (
      <div className="Consult">
         <Section className="max-w-[1440px] py-16 md:py-24" id="consult">
            <div className="w-full flex flex-col gap-15 lg:gap-24">
               {/* ── Hero ───────────────────────────────────────────────────────── */}
               <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
                  <div className="flex flex-col gap-6 text-right" data-aos="fade-up">
                     <div className="flex flex-wrap gap-2">
                        <Badges
                           className="flex gap-2 bg-black/40 backdrop-blur-xl sm:py-2.5"
                           classText="bg-gradient-to-l from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-[.7rem] sm:text-[.9rem] font-medium"
                           title="مشاوره اول کاملاً رایگان است"
                           isBgradient={true}
                        />
                     </div>
                     <Title topTtl="مشاوره" subTtl="رایگان و صادقانه" />
                     <p className="text-sm leading-9 text-gray-300 md:text-base lg:text-lg">
                        هنوز نمی‌دانید سایتتان را با کدنویسی اختصاصی بسازید یا وردپرس؟ بودجه‌تان چقدر باید باشد و چقدر طول می‌کشد؟ در یک جلسه کوتاه، مسیر درست را با هم پیدا می‌کنیم؛ بدون
                        حرف‌های پیچیده و بدون تعهد برای سفارش.
                     </p>
                     <div className="flex flex-wrap gap-2">
                        {topics.map((t) => (
                           <Badges key={t} className="bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/30 hover:bg-white/10" title={t} />
                        ))}
                     </div>
                     <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <LinkBtn titleBtn="رزرو مشاوره" isgradient={true} href="#consult-form" classParent="w-full sm:w-auto">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                           >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                           </svg>
                        </LinkBtn>
                        <LinkBtn titleBtn="دیدن نمونه‌کارها" href="/projects" classParent="w-full sm:w-auto" />
                     </div>
                  </div>

                  <div className="flex flex-col gap-4" data-aos="fade-up">
                     {heroHighlights.map((item, index) => (
                        <article
                           key={item.title}
                           className="group flex items-start gap-4 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-5 backdrop-blur-lg transition-all duration-300 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 md:p-6"
                           data-aos="fade-up"
                           data-aos-delay={index * 100}
                        >
                           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-[#a78bfa] transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                              {item.icon}
                           </div>
                           <div className="min-w-0">
                              <h3 className="font-bold text-gray-100">{item.title}</h3>
                              <p className="mt-2 text-sm leading-7 text-gray-400">{item.desc}</p>
                           </div>
                        </article>
                     ))}
                  </div>
               </div>

               {/* ── Consultation steps with animated gradient outline ──────────── */}
               <section className="w-full" data-aos="fade-up">
                  <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">مسیر درخواست مشاوره</h2>
                  <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">از فرم تا جلسه، فقط چهار قدم با شما فاصله داریم</p>

                  {/* Rotating conic gradient outline around the steps */}
                  <div className="steps-glow relative mx-auto max-w-[1200px] rounded-[2rem] p-[1.5px]">
                     <div className="relative rounded-[calc(2rem-1.5px)] bg-[#111827]/95 p-5 backdrop-blur-xl md:p-8">
                        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                           {/* Connecting line (desktop, horizontal) */}
                           <span
                              aria-hidden="true"
                              className="pointer-events-none absolute right-[12%] top-[3.4rem] hidden h-px w-[76%] bg-gradient-to-l from-[#4f52c9]/40 via-[#8644c5]/40 to-[#4f52c9]/40 lg:block"
                           />
                           {/* Connecting line (mobile & tablet, vertical, RTL start side) */}
                           <span
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-[2rem] right-[2.05rem] top-[2rem] w-px bg-gradient-to-b from-[#4f52c9]/40 via-[#8644c5]/40 to-[#4f52c9]/40 lg:hidden"
                           />

                           {steps.map((step, index) => (
                              <li key={step.title} className="relative z-10" data-aos="fade-up" data-aos-delay={index * 100}>
                                 <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-purple-500/10 md:p-6">
                                    <div className="flex items-center justify-between">
                                       <div className="step-badge flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/40 to-[#8644c5]/40 text-white ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:scale-105">
                                          {stepIcons[index]}
                                       </div>
                                       <span className="text-3xl font-black leading-none text-white/10 transition-colors duration-300 group-hover:text-white/20">
                                          {["۱", "۲", "۳", "۴"][index]}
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

               {/* ── What you get (outcomes) ────────────────────────────────────── */}
               <section className="w-full" data-aos="fade-up">
                  <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">
                     از این جلسه چه <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">به دست می‌آورید</span>
                  </h2>
                  <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
                     مشاوره ما فقط «حرف خوب» نیست؛ جلسه را با خروجی مشخص و قابل استفاده ترک می‌کنید
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                     {outcomes.map((item, index) => (
                        <article
                           key={item.title}
                           className="group relative flex h-full flex-col rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10"
                           data-aos="fade-up"
                           data-aos-delay={index * 80}
                        >
                           <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 text-[#a78bfa] ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                              {item.icon}
                           </div>
                           <h3 className="mt-4 font-bold text-gray-100">{item.title}</h3>
                           <p className="mt-2 text-sm leading-7 text-gray-400">{item.desc}</p>
                        </article>
                     ))}
                  </div>
               </section>

               {/* ── Who is it for + coverage ───────────────────────────────────── */}
               <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2" data-aos="fade-up">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8">
                     <h3 className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent md:text-2xl">این مشاوره برای چه کسانی است؟</h3>
                     <ul className="mt-6 flex flex-col gap-4">
                        {audiences.map((item, index) => (
                           <li
                              key={item.title}
                              className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.06]"
                              data-aos="fade-up"
                              data-aos-delay={index * 60}
                           >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 text-xs font-bold text-white ring-1 ring-inset ring-white/10">
                                 {["۱", "۲", "۳", "۴"][index]}
                              </span>
                              <div>
                                 <h4 className="font-bold text-gray-200">{item.title}</h4>
                                 <p className="mt-1 text-sm leading-7 text-gray-400">{item.desc}</p>
                              </div>
                           </li>
                        ))}
                     </ul>
                  </div>

                  <div className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8">
                     <h3 className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent md:text-2xl">در جلسه مشاوره چه چیزهایی را مرور می‌کنیم؟</h3>
                     <ul className="mt-6 flex flex-col gap-3">
                        {coverage.map((item, index) => (
                           <li
                              key={item}
                              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-gray-300 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.06]"
                              data-aos="fade-up"
                              data-aos-delay={index * 40}
                           >
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2.2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 aria-hidden="true"
                                 className="h-4 w-4 shrink-0 text-[#a78bfa]"
                              >
                                 <path d="M20 6 9 17l-5-5" />
                              </svg>
                              {item}
                           </li>
                        ))}
                     </ul>
                  </div>
               </section>

               {/* ── Benefits strip ─────────────────────────────────────────────── */}
               <section className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5" data-aos="fade-up">
                  {benefits.map((item, index) => (
                     <article
                        key={item.title}
                        className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 md:p-6"
                        data-aos="fade-up"
                        data-aos-delay={index * 80}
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
               </section>

               {/* ── FAQ ────────────────────────────────────────────────────────── */}
               <section className="w-full" data-aos="fade-up">
                  <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">
                     سوالات <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">پرتکرار</span>
                  </h2>
                  <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">هر سوال دیگری دارید، در فرم پایین بنویسید؛ در همان جلسه پاسخ می‌گیرید</p>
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
                                 <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-4 w-4 transition-transform duration-300 group-open:rotate-180"
                                    aria-hidden="true"
                                 >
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
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-7 w-7"
                           >
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                           </svg>
                        </span>
                        <h2 className="max-w-2xl text-2xl font-bold leading-relaxed text-gray-100 md:text-3xl">
                           یک جلسه کوتاه، <span className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">مسیر سایت شما</span> را روشن می‌کند
                        </h2>
                        <p className="max-w-xl text-sm leading-8 text-gray-400 md:text-base">
                           همین حالا فرم را پر کنید؛ کمتر از یک روز کاری برای هماهنگی جلسه رایگان با شما در ارتباط هستیم.
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                           <LinkBtn titleBtn="رزرو مشاوره رایگان" isgradient={true} href="#consult-form" classParent="w-full sm:w-auto">
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                              >
                                 <path d="M5 12h14" />
                                 <path d="m12 5 7 7-7 7" />
                              </svg>
                           </LinkBtn>
                           <LinkBtn titleBtn="مشاهده نمونه‌کارها" href="/projects" classParent="w-full sm:w-auto" />
                        </div>
                     </div>
                  </div>
               </section>

               {/* ── Consultation form + contact panel ──────────────────────────── */}
               <section id="consult-form" className="grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr]" data-aos="fade-up">
                  <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:p-8" data-aos="zoom-in">
                     <div className="mb-1 flex flex-col gap-1">
                        <h3 className="bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">رزرو مشاوره رایگان</h3>
                        <p className="text-sm text-gray-400">بدون تعهد، فقط یک گفت‌وگوی دوستانه درباره سایت شما</p>
                     </div>
                     <ConsultForm />
                  </div>

                  <aside className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:p-8" data-aos="fade-up">
                     <FormTtl />
                     <div className="flex flex-col gap-3 text-sm text-gray-400">
                        <p className="flex items-start gap-2.5 leading-7">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]"
                              aria-hidden="true"
                           >
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 6v6l4 2" />
                           </svg>
                           معمولاً در کمتر از یک روز کاری پاسخ می‌دهیم.
                        </p>
                        <p className="flex items-start gap-2.5 leading-7">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]"
                              aria-hidden="true"
                           >
                              <path d="M20 6 9 17l-5-5" />
                           </svg>
                           مشاوره اولیه رایگان است و سفارش را ملزم نمی‌کند.
                        </p>
                        <p className="flex items-start gap-2.5 leading-7">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]"
                              aria-hidden="true"
                           >
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                           </svg>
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
   )
}
