import type { ReactNode } from "react"
import { cn } from "../../utils/tailwind-utility"

type ButtonParams = {
    children: ReactNode,
    variant?: "outline" | "primary"
    href?: string
}

export function Button ({children, href, variant}: ButtonParams) {
    
    const _class = cn(
        "px-3 py-1 rounded-sm",
        "hover:bg-slate-200 hover:cursor-pointer",
        {
            "inline-block": href
        },
        {
            "font-semibold": variant,
            "border border-slate-400": variant == "outline",
            "text-white bg-emerald-700 hover:bg-slate-600": variant == "primary",
        }
    )

    if (href) {
        return <a href={href} className={_class}>{children}</a>
    } else {
        return <button className={_class}>{children}</button>
    }
}
