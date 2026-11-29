import type { Metadata } from "next"
import Section from "@/app/components/ui/section"
import Title from "../../components/custom/title"
import Badges from "../../components/custom/badges"
import LinkBtn from "../../components/custom/linkBtn"
import { FormContact, FormTtl } from "../../components/custom/form"
import ConsultForm from "./ConsultForm"
import { en } from "@/lib/i18n/en"

export const metadata: Metadata = {
   title: en.meta.routes.consult.title,
   description: en.meta.routes.consult.description,
}

const heroIcons = [
   <svg key="hh1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
   </svg>,
   <svg key="hh2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="M12 2v4" />
      <path d="m16 6-4 4-4-4" />
      <path d="M20 16a8 8 0 1 0-16 0" />
      <path d="M20 16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3" />
   </svg>,
   <svg key="hh3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
   </svg>,
]

const outcomeIcons = [
   <svg key="o1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M9 11l3 3 8-8" />
      <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
   </svg>,
   <svg key="o2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
   </svg>,
   <svg key="o3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="m3 6 1 1 2-2" />
      <path d="m3 12 1 1 2-2" />
      <path d="m3 18 1 1 2-2" />
   </svg>,
   <svg key="o4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
   </svg>,
]

const benefitIcons = [
   <svg key="b1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
   </svg>,
   <svg key="b2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
   </svg>,
   <svg key="b3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="m8 2 1.88 1.88" />
      <path d="M14.12 3.88 16 2" />
      <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6z" />
      <path d="M12 20v-9" />
      <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
      <path d="M6 13.12H3" />
      <path d="M21 5c0 2.1-1.6 3.8-3.53 4" />
      <path d="M21 13.12h-3" />
   </svg>,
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

export default function Consult() {
   return (
      <div className="Consult">
         <Section className="max-w-[1440px] py-16 md:py-24" id="consult">
            <div className="w-full flex flex-col gap-15 lg:gap-24">
               {/* ── Hero ───────────────────────────────────────────────────────── */}
               <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
                  <div className="flex flex-col gap-6" data-aos="fade-up">
                     <div className="flex flex-wrap gap-2">
                        <Badges
                           className="flex gap-2 bg-black/40 backdrop-blur-xl sm:py-2.5"
                           classText="bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-[.7rem] sm:text-[.9rem] font-medium"
                           title={en.consult.hero.badge}
                           isBgradient={true}
                        />
                     </div>
                     <Title topTtl={en.consult.hero.titleTop} subTtl={en.consult.hero.titleSub} />
                     <p className="text-sm leading-9 text-gray-300 md:text-base lg:text-lg">
                        {en.consult.hero.body}
                     </p>
                     <div className="flex flex-wrap gap-2">
                        {en.consult.hero.topics.map((topic) => (
                           <Badges key={topic} className="bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/30 hover:bg-white/10" title={topic} />
                        ))}
                     </div>
                     <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <LinkBtn titleBtn={en.consult.hero.primaryCta} isgradient={true} href="#consult-form" classParent="w-full sm:w-auto">
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                           >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                           </svg>
                        </LinkBtn>
                        <LinkBtn titleBtn={en.consult.hero.secondaryCta} href="/projects" classParent="w-full sm:w-auto" />
                     </div>
                  </div>

                  <div className="flex flex-col gap-4" data-aos="fade-up">
                     {en.consult.hero.highlights.map((item, index) => (
                        <article
                           key={item.title}
                           className="group flex items-start gap-4 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-5 backdrop-blur-lg transition-all duration-300 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 md:p-6"
                           data-aos="fade-up"
                           data-aos-delay={index * 100}
                        >
                           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-[#a78bfa] transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                              {heroIcons[index]}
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
                  <h2 className="mb-2 text-center text-2xl font-bold text-gray-100 md:text-3xl">{en.consult.stepsSection.title}</h2>
                  <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">{en.consult.stepsSection.description}</p>

                  {/* Rotating conic gradient outline around the steps */}
                  <div className="steps-glow relative mx-auto max-w-[1200px] rounded-[2rem] p-[1.5px]">
                     <div className="relative rounded-[calc(2rem-1.5px)] bg-[#111827]/95 p-5 backdrop-blur-xl md:p-8">
                        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                           {/* Connecting line (desktop, horizontal) */}
                           <span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-[12%] top-[3.4rem] hidden h-px w-[76%] bg-gradient-to-r from-[#4f52c9]/40 via-[#8644c5]/40 to-[#4f52c9]/40 lg:block"
                           />
                           {/* Connecting line (mobile & tablet, vertical, left start side) */}
                           <span
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-[2rem] left-[2.05rem] top-[2rem] w-px bg-gradient-to-b from-[#4f52c9]/40 via-[#8644c5]/40 to-[#4f52c9]/40 lg:hidden"
                           />

                           {en.consult.stepsSection.steps.map((step, index) => (
                              <li key={step.title} className="relative z-10" data-aos="fade-up" data-aos-delay={index * 100}>
                                 <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-purple-500/10 md:p-6">
                                    <div className="flex items-center justify-between">
                                       <div className="step-badge flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/40 to-[#8644c5]/40 text-white ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:scale-105">
                                          {stepIcons[index]}
                                       </div>
                                       <span className="text-3xl font-black leading-none text-white/10 transition-colors duration-300 group-hover:text-white/20">
                                          {String(index + 1).padStart(2, '0')}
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
                     {en.consult.outcomesSection.title}{' '}
                     <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">{en.consult.outcomesSection.accent}</span>
                  </h2>
                  <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">
                     {en.consult.outcomesSection.description}
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                     {en.consult.outcomesSection.items.map((item, index) => (
                        <article
                           key={item.title}
                           className="group relative flex h-full flex-col rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10"
                           data-aos="fade-up"
                           data-aos-delay={index * 80}
                        >
                           <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 text-[#a78bfa] ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                              {outcomeIcons[index]}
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
                     <h3 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent md:text-2xl">{en.consult.audience.title}</h3>
                     <ul className="mt-6 flex flex-col gap-4">
                        {en.consult.audience.items.map((item, index) => (
                           <li
                              key={item.title}
                              className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.06]"
                              data-aos="fade-up"
                              data-aos-delay={index * 60}
                           >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4f52c9]/30 to-[#8644c5]/30 text-xs font-bold text-white ring-1 ring-inset ring-white/10">
                                 {String(index + 1).padStart(2, '0')}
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
                     <h3 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent md:text-2xl">{en.consult.coverage.title}</h3>
                     <ul className="mt-6 flex flex-col gap-3">
                        {en.consult.coverage.items.map((item, index) => (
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
                  {en.consult.benefits.map((item, index) => (
                     <article
                        key={item.title}
                        className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 md:p-6"
                        data-aos="fade-up"
                        data-aos-delay={index * 80}
                     >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-[#a78bfa] transition-all duration-300 group-hover:scale-105 group-hover:text-white">
                           {benefitIcons[index]}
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
                     {en.consult.faq.title}{' '}
                     <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">{en.consult.faq.accent}</span>
                  </h2>
                  <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-8 text-gray-400 md:text-base">{en.consult.faq.description}</p>
                  <div className="mx-auto flex max-w-3xl flex-col gap-3">
                     {en.consult.faq.items.map((item, index) => (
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
                  <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#181d33] via-[#1a1730] to-[#231a38] p-8 text-center md:p-12">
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
                           {en.consult.cta.titleLead}{' '}
                           <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">{en.consult.cta.titleAccent}</span>
                        </h2>
                        <p className="max-w-xl text-sm leading-8 text-gray-400 md:text-base">
                           {en.consult.cta.description}
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                           <LinkBtn titleBtn={en.consult.cta.primary} isgradient={true} href="#consult-form" classParent="w-full sm:w-auto">
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                              >
                                 <path d="M5 12h14" />
                                 <path d="m12 5 7 7-7 7" />
                              </svg>
                           </LinkBtn>
                           <LinkBtn titleBtn={en.consult.cta.secondary} href="/projects" classParent="w-full sm:w-auto" />
                        </div>
                     </div>
                  </div>
               </section>

               {/* ── Consultation form + contact panel ──────────────────────────── */}
               <section id="consult-form" className="grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr]" data-aos="fade-up">
                  <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl md:p-8" data-aos="zoom-in">
                     <div className="mb-1 flex flex-col gap-1">
                        <h3 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">{en.consult.form.title}</h3>
                        <p className="text-sm text-gray-400">{en.consult.form.subtitle}</p>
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
                           {en.consult.form.privacy[0]}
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
                           {en.consult.form.privacy[1]}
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
