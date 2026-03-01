import { cn } from "../../utils/tailwind-utility"

type HeaderAppNameParams = {
    logoPath: string,
    title: string
}

export function HeaderAppTitle ({logoPath, title}: HeaderAppNameParams) {
    const filename = logoPath.split("/").at(-1)
    return <div className={cn("flex items-center gap-1")}>
        <div><img src={logoPath} alt={filename} width={35} height={35}/></div>
        <span className={cn("text-xl")}>{title}</span>
    </div>
}