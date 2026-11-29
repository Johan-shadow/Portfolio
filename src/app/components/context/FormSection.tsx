import Ttlsec from "../custom/ttlsec"
import Section from "../ui/section"
import { Form, FormInput, FormSubmit, FormTtl, TelegramBanner } from "../custom/form"

export default function NextSec() {
  return (
    <Section className="IntroSection w-full max-w-[1440px] py-16 md:py-24" id="contact">
        <div className="w-full flex flex-col gap-8">
          <Ttlsec ttl="تماس با ما" desc="سوالی دارید؟ پیامی بفرستید تا در اسرع وقت با شما در ارتباط باشیم" classDesc="desc text-center leading-6" />

          <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
            {/* Form column */}
            <div className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl md:p-8" data-aos="fade-up">
              <FormTtl />
              <Form>
                <FormInput id="name" placeHolder="نام و نام خانوادگی">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-focus-within:text-[#6366f1] transition-colors"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </FormInput>
                <FormInput id="gmail" type="gmail" placeHolder="ایمیل شما">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-focus-within:text-[#6366f1] transition-colors"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                </FormInput>
                <FormInput id="message" textarea={true} placeHolder="پیام شما">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-focus-within:text-[#6366f1] transition-colors"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                </FormInput>
                <FormSubmit />
              </Form>
              <TelegramBanner />
            </div>

            {/* Contact column */}
            <div className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl md:p-8" data-aos="fade-up">
              <div className="flex items-center gap-4">
                <hr className="h-1 w-8 my-4 rounded-full bg-indigo-500 text-indigo-500" />
                <span className="text-lg text-white lg:text-xl">در ارتباط باشید</span>
              </div>
              <p className="mb-5 text-sm leading-7 text-gray-400">
                اکانت‌های رسمی ما؛ برای پروژه، همکاری یا هر سوال فنی در دسترس هستیم.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://t.me/smy_shadow"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex gap-4 rounded-lg border border-[#229ED9]/40 bg-[#229ED9]/15 px-3 py-3 transition-all duration-300 hover:scale-[1.02] hover:bg-[#229ED9]/25"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#229ED9] p-2.5 text-white shadow-md shadow-[#229ED9]/30 transition-transform duration-500 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
                  </div>
                  <div className="flex flex-col justify-center text-gray-300">
                    <p className="m-0 font-semibold text-white">تلگرام — سریع‌ترین راه</p>
                    <span dir="ltr" className="english-font m-0 text-right text-sm font-medium text-gray-400">@smy_shadow</span>
                  </div>
                </a>
                <a
                  href="https://t.me/itsnobdy"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex gap-4 rounded-lg border border-[#229ED9]/40 bg-[#229ED9]/15 px-3 py-3 transition-all duration-300 hover:scale-[1.02] hover:bg-[#229ED9]/25"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#229ED9] p-2.5 text-white shadow-md shadow-[#229ED9]/30 transition-transform duration-500 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
                  </div>
                  <div className="flex flex-col justify-center text-gray-300">
                    <p className="m-0 font-semibold text-white">تلگرام</p>
                    <span dir="ltr" className="english-font m-0 text-right text-sm font-medium text-gray-400">@itsnobdy</span>
                  </div>
                </a>
                <a
                  href="https://github.com/smystm"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex gap-4 rounded-lg border border-white/10 bg-white/5 px-3 py-3 transition-all duration-300 hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/10 p-2.5 transition-transform duration-500 group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-6 h-6 text-white transition-all duration-500"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                  </div>
                  <div className="flex flex-col justify-center text-gray-300">
                    <p className="m-0 font-semibold text-white">گیت‌هاب</p>
                    <span dir="ltr" className="english-font m-0 text-right text-sm font-medium text-gray-400">github.com/smystm</span>
                  </div>
                </a>
              </div>
              <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-gray-400">
                <p className="flex items-start gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  معمولاً در کمتر از یک روز کاری پاسخ می‌دهیم.
                </p>
                <p className="mt-2 flex items-start gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-[#a78bfa]"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
                  اطلاعات شما محرمانه می‌ماند.
                </p>
              </div>
            </div>
          </div>
        </div>
    </Section>
  )
}
