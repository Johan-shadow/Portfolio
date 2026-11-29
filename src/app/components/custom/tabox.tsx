import { ReactNode } from "react"
type props={
    children:ReactNode,
    className:string,
    id:string
}


export default function Tabox({children, className, id}: props) {
  return (
    <div data-tab-panel={id} className={`tab-panel mx-auto mt-8 rounded-lg p-6 ${className}`}>
        {children}
    </div>
  )
}
