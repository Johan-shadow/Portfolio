import LinkBtn from './linkBtn';
import { teamResumes } from '@/data/team';
import { en } from '@/lib/i18n/en';
import { social } from '@/lib/social';

const aboutMe = en.home.showcase.resumes.aboutMe;

export default function TeamResumes() {
  return (
    <div className="w-full">
      <div className="grid gap-4 lg:grid-cols-[1.35fr_.85fr]">
        <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/80 p-6 backdrop-blur-lg md:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#7c3aed]/15 blur-3xl" />
          <div className="relative">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4f52c9] to-[#8644c5] text-lg font-black tracking-tight text-white shadow-lg shadow-purple-500/25">
                {aboutMe.monogram}
                <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-emerald-400" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">{aboutMe.name}</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {aboutMe.status}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-gray-400">{aboutMe.role}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-7 text-gray-400 md:text-[15px] md:leading-8">
              {aboutMe.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label={aboutMe.focusLabel}>
              {aboutMe.focus.map((item) => (
                <li key={item} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-gray-300">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {social.githubUrl && (
                <a
                  href={social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${aboutMe.githubCta} (${social.githubUsername})`}
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  {aboutMe.githubCta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5 text-gray-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              )}
              <LinkBtn
                href="/#contact"
                titleBtn={en.home.showcase.resumes.contactCta}
                classParent="w-fit"
                classBtn="px-4 py-2.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] text-white"
              />
            </div>
          </div>
        </article>

        <aside className="flex flex-col self-start rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/80 p-6 backdrop-blur-lg">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a78bfa]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M9 13h6" />
                <path d="M9 17h4" />
              </svg>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-500">{aboutMe.fileType}</span>
          </div>

          {teamResumes.length === 0 ? (
            <>
              <h3 className="mt-6 text-lg font-bold text-white">{en.home.showcase.resumes.emptyTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-gray-400">{aboutMe.resumeNote}</p>
              <p className="mt-5 border-t border-white/10 pt-5 text-xs leading-6 text-gray-500">{en.home.showcase.resumes.emptyDescription}</p>
            </>
          ) : (
            <div className="mt-5 flex flex-col gap-3">
              {teamResumes.map((resume) => (
                <div key={resume.file} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-sm font-semibold text-white">{resume.name}</h3>
                  <p className="mt-0.5 text-xs text-gray-400">{resume.role}</p>
                  <a
                    href={resume.file}
                    download
                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 transition-all duration-300 hover:bg-white/10"
                  >
                    {en.home.showcase.resumes.download}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M12 15V3" />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}