import { cn } from "../../utils/tailwind-utility";

type TableParams = {
    meta?: any,
    content: Record<string, any[]>
}

export function Table({meta, content}: TableParams) {
    const headers = Object.keys(content)
    const nbLine = () => {
        let max = 0;
        for (const h of headers) {
            max = Math.max(max, content[h].length)
        } 
        return max
    }
    const shape = {col: headers.length, line: nbLine()}
    
    /**
     * lineRange: range from 0 to line number (n => [0..n])
     */
    const lineRange = (() => {
        let range: number[] = []
        for (let i = 0; i < shape.line; i++) {
           range = [...range, i] 
        }
        return range
    })()

    const _trclass = cn("border-y-1 hover:bg-slate-100")
    const _tdclass = cn("py-1 text-left px-2 truncate border-1 border-[#3b3b3b]")

    return <div className="w-full overflow-x-auto">
    <table className="w-full table-fixed min-w-[800px] bg-[#252525] text-sm">
        <thead>
            <tr className={cn("border-1 border-slate-300 py-3 bg-[#3b3b3b]")}>
               {headers.map((value) => <th className={cn(_tdclass, "font-semibold")}>{value}</th>)} 
            </tr>
        </thead>
        <tbody>
            {lineRange.map((line) => <tr className={cn(_trclass)}>{headers.map((header) => <td className={_tdclass}>{content[header][line]}</td>)}</tr>)}
        </tbody>
    </table>
    </div>
}
