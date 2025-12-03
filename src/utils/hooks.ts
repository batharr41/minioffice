import { useAtom } from "jotai";
import { FileText, Grid3X3, Home, ImageIcon } from "lucide-react";
import { useLocation } from "wouter"
import { recentFilesAtom, type IFile } from "./state";

export const navItems = [
    { id: 'home', icon: Home, label: 'Home', href: "/", color: 'bg-blue-500' },
    { id: 'docs', icon: FileText, label: 'DocuWrite', href: "/docs", color: 'bg-blue-500' },
    { id: 'sheets', icon: Grid3X3, label: 'GridSheet', href: '/sheets', color: 'bg-emerald-500' },
    { id: 'pics', icon: ImageIcon, label: 'PixelStudio', href: '/pics', color: 'bg-purple-500' },
    { id: 'settings', icon: ImageIcon, label: 'Settings', href: '/settings', color: 'bg-purple-500' },
];

export type pageType = "home" | "docs" | "sheets" | "pics"

export const useUrlData = () => {
    const [loc] = useLocation()
    const navItem = navItems.reverse().find(n => {
        return loc.endsWith(n.href)
    })
    return { navItem, page: navItem?.id as pageType }
}

export const useRecentFiles = () => {
    const [recents, setRecents] = useAtom(recentFilesAtom)

    const addRecent = (file: IFile) => {
        const newRecents = [...recents]
        newRecents.unshift(file)
        setRecents(newRecents)
    }

    const clearAll = () => {
        setRecents([])
    }

    return { recents, addRecent, clearAll }
}