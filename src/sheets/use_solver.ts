import { charToNum } from "../utils/data.ts"

const REG = /([=+\-*/():,])/

export const useSolver = () => {

    const solve = ({ cells, setCells, formulas }: {
        cells: string[][],
        formulas: string[][],
        setCells: (cells: any) => void
    }) => {
        cells = JSON.parse(JSON.stringify(cells)) as string[][]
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

            // Solve functions eg sum(A1:C1)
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
            let newTypes = [...types]
            let newResults = [...results]
            newResults.reverse()
            toMerge.reverse().forEach((merge, i) => {
                newToks[merge[0]] = String(newResults[i])
                newToks.splice(merge[0] + 1, 5)
                newTypes[merge[0]] = "num"
                newTypes.splice(merge[0] + 1, 5)
                console.log("new", newResults[i])
            })
            console.log("new toks", newToks)
            console.log("new types", newTypes)

            // replace range value 
            for (let i = 0; i < newToks.length; i++) {
                if (newTypes[i] === 'range') {
                    const [col, row] = rangeToPoint(newToks[i])
                    console.log("Range", newToks[i], row, col)
                    const val = cells[row - 1][col]
                    console.log("Range2:", row - 1, col, newToks[i], val)
                    newToks[i] = isNaN(Number(val)) ? `'${val}'` : val
                }
            }

            console.log("new toks", newToks)
            const expr = newToks.join(" ").toLowerCase()
            try {
                const func = new Function(`
                    const {
                        abs, ceil, floor, round, sqrt, log, log10, exp,
                        sin, cos, tan, asin, acos, atan, min, max, pow
                    } = Math;
                    const mod = (a, b) => a % b;
                    const quotient = (a, b) => Math.trunc(a / b);
                    const sign = (n) => Math.sign(n);

                    const sum = (...arr) => arr.flat().reduce((a, b) => a + b, 0);
                    const average = (...arr) => SUM(...arr) / arr.flat().length;
                    const count = (...arr) => arr.flat().filter(v => v !== null && v !== "").length;
                    const product = (...arr) => arr.flat().reduce((a, b) => a * b, 1);

                    const len = (s) => String(s).length;
                    const lower = (s) => String(s).toLowerCase();
                    const upper = (s) => String(s).toUpperCase();
                    const trim = (s) => String(s).trim();
                    const concat = (...s) => s.join("");

                    const if_ = (cond, t, f) => cond ? t : f;
                    const and = (...xs) => xs.every(Boolean);
                    const or  = (...xs) => xs.some(Boolean);
                    const not = (x) => !x;

                    const int = (n) => Math.trunc(n);
                    const rand = () => Math.random();
                    const randbetween = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

                    return ${expr}
                    `)
                const res = func()
                cells[f.row][f.col] = res
            } catch (e) {
                console.warn("Error", expr, e)
                cells[f.row][f.col] = "#ERROR"
            }
        }
        setCells(cells)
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
        const nos = nums.map(n => Number(n)).filter(n => !isNaN(n))
        if (name == "sum") {
            let total = nos.reduce((p, c) => {
                return p + c
            }, 0)
            return total
        }
        if (name == "count") {
            return nums.length
        }
        if (["average", "avg", "mean"].includes(name)) {
            let total = nos.reduce((p, c) => {
                return p + c
            }, 0)
            return total / nos.length
        }
        if (name == "min") {
            return Math.min(...nos)
        }
        if (name == "max") {
            return Math.max(...nos)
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
        ['10', '15', '30', '40'],
        ['14', '10', '23', '45'],
        ['14', '20', '23', '45'],
        ['14', '', '23', '45'],
    ]
    const formulas = [
        ['', '', '', '  15 + sum(A1:C1) / count(A1:C1)'],
        ['', '', '', ''],
        ['', '', '', ''],
        ['', '=a1+ sum(b1:b3)/count(b1:b3)', '', ''],
    ]
    const res = solve({
        cells,
        setCells: () => { },
        formulas,
    })
    console.log("Res", res)
}