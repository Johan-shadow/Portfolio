import Bgradient from "../ui/bgradient"

type props = {
    children: React.ReactNode
    linkIcon: string
    label?: string
}

export default function IconBtn({children, linkIcon, label}: props) {
  return (
    <a href={linkIcon} target="_blank" rel="noreferrer" aria-label={label} className="group inline-flex">
        <span className="relative cursor-pointer p-3">
            <Bgradient className={`from-[#4f52c9] to-[#8644c5] rounded-xl blur opacity-30`}></Bgradient>
            <span className="relative flex justify-center items-center bg-black/50 backdrop-blur-xl rounded-xl border border-white/10 p-2 group-hover:border-white/20 transition-all duration-300">
                {children}
            </span>
        </span>
    </a>
  )
}
