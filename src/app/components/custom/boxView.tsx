import { ReactNode } from "react"
import Bgradient from "../ui/bgradient"

type props={
    children?: ReactNode,
    count:Number,
    topText:string,
    subText:string
    isBgradient?:boolean,
}

export default function BoxView({children,count,topText,subText,isBgradient=true} : props) {
  return (
    <article className="w-full h-full flex items-center relative">
        { isBgradient ?  <Bgradient className={`from-[#4f52c9] to-[#8644c5] rounded-3xl opacity-30 `}/> : null }
        <div className="w-full h-full relative rounded-3xl p-4 flex flex-col space-y-4 bg-gray-900/50 backdrop-blur-lg">
            <div className="w-full flex justify-between">
                <div className="svgBox w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    {children}
                </div>
                <div className="counter text-3xl px-2 pt-6 font-bold">{ count.toString() }</div>
            </div>
            <div className="w-full flex justify-between px-2">
                <div className="parents flex flex-col gap-1 justify-center">
                    <p className="m-0 text-md md:text-lg text-gray-200">{topText}</p>
                    <p className="m-0 text-xs md:text-sm text-gray-400 ">{subText}</p>
                </div>
            </div>
        </div>
    </article>
  )
}
