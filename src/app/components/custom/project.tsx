import { ReactNode } from "react"
import Bgradient from "../ui/bgradient"
import Button from "../ui/buttons"
import Link from "next/link"
import Image from "next/image"
import type { ProjectRepo } from "@/data/projects"
import { en } from "@/lib/i18n/en"

type propsTpl = {
    children: ReactNode
}

function ProjectTpl({children}: propsTpl) {
  return (
    <div className="grid grid-cols-1 auto-rows-fr items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 py-5">
        {children}
    </div>
  )
}
type props = {
    title: string,
    src:string,
    desc:string
    slug?: string,
    category?: string,
    techs?: string[],
    demo?: string,
    repo?: ProjectRepo,
    priority?: boolean,
}

function Project({title,src,desc,slug,category,techs,demo,repo,priority}: props) {
  const detailsHref = slug ? `/projects/${slug}` : "";
  return (
    <div className="group relative flex h-full w-full flex-col rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg" data-aos="fade-up">
        <Bgradient className="absolute from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-30 group-hover:opacity-70 blur rounded-2xl"></Bgradient>

        {detailsHref ? (
          <Link
            href={detailsHref}
            aria-label={en.a11y.projectDetails(title)}
            className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70"
          />
        ) : null}

        <div className="relative flex h-full w-full flex-col rounded-2xl border border-white/5 p-6 transition-all duration-600 hover:shadow-purple-500/20 group-hover:border-purple-500/40">
            <div className="flex w-full flex-1 flex-col">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl group-hover:border-white/20 transition-transform duration-600">
                    <Image
                      src={src}
                      alt={title}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      priority={priority}
                      className="object-cover transform group-hover:scale-105 transition-transform duration-600"
                    />
                </div>
                <div className="relative mt-8 flex flex-1 flex-col px-1">
                    <div className="flex flex-col">
                        {category ? (
                          <span className="w-fit text-[11px] md:text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-gray-300">{category}</span>
                        ) : null}
                        <h4 className="font-bold text-sm md:text-base tracking-wide text-slate-300 group-hover:text-white transition-colors duration-600 py-2">{title}</h4>
                        <p className="text-xs md:text-sm mt-1 text-gray-400 py-2 leading-7">{desc}</p>
                        {techs && techs.length > 0 ? (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {techs.slice(0, 3).map((t) => (
                              <span key={t} className="text-[10px] md:text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400">{t}</span>
                            ))}
                          </div>
                        ) : null}
                    </div>

                    <div className={`relative z-20 mt-auto flex flex-row justify-between items-center pt-4 text-xs md:text-sm ${detailsHref ? 'pointer-events-none' : ''}`}>
                        {detailsHref ? (
                          <span className="inline-flex gap-1.5 items-center px-4 py-2 rounded-lg bg-white/5 text-white/90 transition-all duration-300 group-hover:bg-white/10 group-hover:scale-105">
                              <span>{en.projects.card.details}</span>
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                          </span>
                        ) : (
                        <Button name={en.projects.card.details} className="pointer-events-auto inline-flex gap-1.5 items-center px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500/50 hover:cursor-pointer" choose="none" send="none">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                        </Button>
                        )}
                        <div className="pointer-events-auto flex items-center gap-3">
                          {demo ? (
                            <Link href={demo} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 inline-flex gap-1.5 cursor-pointer">
                                <span>{en.projects.card.viewSite}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
                            </Link>
                          ) : null}
                          {repo ? (
                            <Link href={repo.href} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white transition-colors duration-300 inline-flex gap-1.5 cursor-pointer">
                                <span>{en.projects.card.github}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
                            </Link>
                          ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}


export {ProjectTpl, Project}
