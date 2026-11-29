import Bgradient from "../ui/bgradient"
import { ReactNode } from "react"

type props={
    src: string,
    tech: string,
    className?: string,
    labelClassName?: string,
}

export default function Techs({src, tech, className, labelClassName}: props ) {
  return (
    <div className={`${className} group flex flex-col items-center gap-2.5 rounded-2xl bg-slate-800/50 px-3 py-4 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-slate-700/50 hover:shadow-xl`}>
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/95 p-3 ring-1 ring-black/5 md:h-[4.5rem] md:w-[4.5rem]">
            <Bgradient className="from-[#4f52c9] to-[#8644c5] rounded-2xl opacity-0 blur" />
            <img
              src={src}
              alt={tech}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="relative h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110 md:h-11 md:w-11"
            />
        </div>
        <div dir="auto" className={`text-center text-sm font-bold tracking-wide text-slate-300 transition-colors duration-300 group-hover:text-white md:text-base ${labelClassName ?? ''}`}>{tech}</div>
    </div>
  )
}

type propsTmpl={
    children: ReactNode
}

export function TechTmpl({children}: propsTmpl) {
  return (
    <div dir="ltr" className="tchbox grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-6">
      {children}
    </div>
  )
}
