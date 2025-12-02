import { atom } from "jotai"

export const activeTabAtom = atom("home" as "home" | "docs" | "sheets" | "pics")