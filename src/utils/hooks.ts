import { FileText, Grid3X3, Home, ImageIcon } from "lucide-react";
import { useLocation } from "wouter"

export const navItems = [
    { id: 'home', icon: Home, label: 'Home', href: "/" },
    { id: 'docs', icon: FileText, label: 'DocuWrite', href: "/docs" },
    { id: 'sheets', icon: Grid3X3, label: 'GridSheet', href: '/sheets' },
    { id: 'pics', icon: ImageIcon, label: 'PixelStudio', href: '/pics' },
];

export type pageType = "home" | "docs" | "sheets" | "pics"

export const useUrlData = () => {
    const [loc] = useLocation()
    const navItem = navItems.reverse().find(n => {
        return loc.endsWith(n.href)
    })
    return { navItem, page: navItem?.id as pageType }
}