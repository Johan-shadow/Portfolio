import LinkBtn from './linkBtn';
import { teamResumes } from '@/data/team';
import { en } from '@/lib/i18n/en';

export default function TeamResumes() {
  if (teamResumes.length === 0) {
    return (
      <div className="w-full rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg p-8 md:p-12 text-center">
        <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#a78bfa]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-white">{en.home.showcase.resumes.emptyTitle}</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-8 text-gray-400">
          {en.home.showcase.resumes.emptyDescription}
        </p>
        <div className="mt-7 flex justify-center">
          <LinkBtn titleBtn={en.home.showcase.resumes.contactCta} href="/#contact" classBtn="bg-gradient-to-r from-[#4f52c9] to-[#8644c5]" classParent="hover:scale-105 duration-300" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
      {teamResumes.map((resume) => (
        <div
          key={resume.file}
          className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg p-6 flex flex-col gap-4"
        >
          <div>
            <h3 className="text-lg font-bold text-white">{resume.name}</h3>
            <p className="mt-1 text-sm text-gray-400">{resume.role}</p>
          </div>
          <a
            href={resume.file}
            download
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/90 transition-all duration-300 hover:bg-white/10 hover:scale-105 active:scale-95"
          >
            <span>{en.home.showcase.resumes.download}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></svg>
          </a>
        </div>
      ))}
    </div>
  );
}
