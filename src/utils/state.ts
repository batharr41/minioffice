import { atom } from "jotai"
import { atomWithStorage } from "jotai/utils"

export const activeTabAtom = atom("home" as "home" | "docs" | "sheets" | "pics")

export type IFile = {
    name: string,
    type: string,
    date: number,
    data: any,
}

export const recentFilesAtom = atomWithStorage("rec-files", [] as IFile[])

export const imageDataAtom = atom("")

export const docsDataAtom = atom(`
    <p>
        <span>Project Alpha<span><br />
        <span>Start typing your document here...</span>
    </p>
`)


const ROW_COUNT = 20
export const COL_COUNT = 6
const cells = Array(ROW_COUNT).fill(null).map(() => Array(COL_COUNT).fill('')) as string[][]
const formulas = Array(ROW_COUNT).fill(null).map(() => Array(COL_COUNT).fill('')) as string[][]

export const sheetsDataAtom = atom({ cells, formulas })

export const configAtom = atomWithStorage('config', { userName: "User", projectName: "Untitled" })
