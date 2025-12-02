import { charToNum } from "../utils/data.ts"

const REG = /([=+\-*/():])/

export const useSolver = () => {

    const solve = ({ cells, setCells, formulas }: {
        cells: string[][],
        formulas: string[][],
        setCells: (cells: any) => void
    }) => {

        const forms = [] as { row: number, col: number, form: string }[]
        formulas.forEach((row, rIndex) => {
            row.forEach((cell, cIndex) => {
                cell = cell.trim()
                if (cell.startsWith("=")) {
                    forms.push({ row: rIndex, col: cIndex, form: cell.substring(1) })
                }
            })
        })

        console.log('forms', forms)
        for (const f of forms) {
            const { form } = f
            const tokens = form.split(REG).map(s => s.trim()).filter(Boolean);
            const types = getTokTypes(tokens)
            console.log("tokens", tokens)
            console.log("types", types)

            const toMerge = [] as [number, number][]
            const results = [] as number[]
            for (let i = 0; i < types.length; i++) {
                if (types[i] === "" && types[i + 1] == "(" &&
                    types[i + 2] === "range" && types[i + 3] === ":" &&
                    types[i + 4] === "range" && types[i + 5] === ")"
                ) {
                    const func = tokens.slice(i, i + 6)
                    console.log("func", func)
                    toMerge.push([i, i + 5])
                    const res = solveFunc({
                        r1: tokens[i + 2], r2: tokens[i + 4],
                        kind: ":", cells, name: tokens[i],
                    })
                    results.push(res)
                }
            }
            
            let newToks = [...tokens]
            toMerge.reverse().forEach((merge, i) => {
                newToks[merge[0]] = String(results.reverse()[i])
                newToks.splice(merge[0] + 1, 5)
            })
            console.log("new toks", newToks)
            const expr = newToks.join(" ")
            return eval(expr)
        }

    }

    const getTokTypes = (toks: string[]) => {
        return toks.map(tok => {
            if (tok.length === 2 && isAlpha(tok[0]) && isDigit(tok[1])) {
                return "range"
            }
            if (tok === "(") return "("
            if (tok === ")") return ")"
            if (tok === ":") return ":"
            if (isDigit(tok)) return "num"
            if (REG.test(tok)) return "oper"
            return ""
        })
    }

    const rangeToPoint = (r: string) => {
        const [t1, t2] = r.split("")
        return [charToNum(t1), Number(t2)]
    }

    const getRange = (r1: string, r2: string, cells: string[][]) => {
        const nums = [] as string[]
        const start = rangeToPoint(r1)
        const end = rangeToPoint(r2)
        console.log("start", start, r1, "end", end, r2)

        const isRow = start[0] === end[0]
        const isCol = start[1] === end[1]

        const cols = [start[0], end[0]]
        const rows = [start[1], end[1]]
        for (let r = Math.min(...rows); r <= Math.max(...rows); r++) {
            for (let c = Math.min(...cols); c <= Math.max(...cols); c++) {
                nums.push(cells[r - 1][c])
            }
        }

        return { nums, isRow, isCol }
    }

    const solveFunc = ({ r1, r2, cells, name }: {
        r1: string, r2: string, kind: ":", name: string, cells: string[][],
    }) => {
        name = name.toLowerCase()
        const { nums } = getRange(r1, r2, cells)
        if (name == "sum") {
            let total = 0
            nums.forEach(n => {
                let no = Number(n)
                if (!isNaN(no)) total += no
            })
            return total
        }
        if (name == "count") {
            return nums.length
        }
        return 0;
    }

    function isDigit(str: string) {
        return /^[0-9]+$/.test(str);
    }

    function isAlpha(str: string) {
        return /^[A-Za-z]+$/.test(str);
    }

    return { solve }
}

let isMain = true
if (isMain) {
    const { solve } = useSolver()
    const cells = [
        ['10', '20', '30', '40'],
        ['14', '54', '23', '45'],
    ]
    const formulas = [
        ['', '', '', '  = 15 + sum(A1:C1) / count(A1:C1)'],
        ['', '', '', ''],
    ]
    const res = solve({
        cells,
        setCells: () => { },
        formulas,
    })
    console.log("Res", res)
}