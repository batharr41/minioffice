import { atom } from "jotai"
import { atomWithStorage } from "jotai/utils"

export const activeTabAtom = atom("home" as "home" | "docs" | "sheets" | "pics")

export type IFile = {
    name: string,
    type: string,
    data: any,
}

export const recentFilesAtom = atomWithStorage("rec-files", [] as IFile[]) 