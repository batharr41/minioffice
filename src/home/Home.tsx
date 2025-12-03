import { FileText, FolderOpen, Grid3X3, ImageIcon, MoreVertical } from "lucide-react";
import { Link, useLocation } from "wouter";
import { navItems, useRecentFiles } from "../utils/hooks";
import { useAtomValue, useSetAtom } from "jotai";
import { configAtom, docsDataAtom, imageDataAtom, sheetsDataAtom } from "../utils/state";

export const Home = () => {
    const { recents, clearAll } = useRecentFiles()
    const setImage = useSetAtom(imageDataAtom)
    const setDocs = useSetAtom(docsDataAtom)
    const setSheets = useSetAtom(sheetsDataAtom)
    const [, setLoc] = useLocation()
    const config = useAtomValue(configAtom)

    const apps = [
        { href: '/docs', title: 'DocuWrite', desc: 'Create documents & reports', icon: FileText, color: 'bg-blue-500' },
        { href: '/sheets', title: 'GridSheet', desc: 'Manage data & spreadsheets', icon: Grid3X3, color: 'bg-emerald-500' },
        { href: '/pics', title: 'PixelStudio', desc: 'Edit photos & apply filters', icon: ImageIcon, color: 'bg-purple-500' },
    ];

    return (
        <div className="h-full overflow-auto p-8 md:p-12 max-w-6xl mx-auto w-full animate-fade-in">
            <header className="mb-12">
                <h1 className="text-4xl font-bold text-slate-800 mb-2">Welcome back, {config.userName}.</h1>
                <p className="text-slate-500">Select an application to start working.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {apps.map((app) => (
                    <Link key={app.href} href={app.href}  >
                        <div className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden" >
                            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500 ${app.color}`}></div>

                            <div className={`w-14 h-14 rounded-xl ${app.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                                <app.icon size={28} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-800 mb-2">{app.title}</h3>
                            <p className="text-slate-500 text-sm">{app.desc}</p>

                            <div className="mt-6 flex items-center text-sm font-medium text-slate-400 group-hover:text-blue-600 transition-colors">
                                Launch App →
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-12 bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-slate-700">
                        Recent Activity
                    </h3>
                    <button className="text-sm text-blue-600 hover:underline cursor-pointer"
                        onClick={clearAll}>
                        Clear All
                    </button>
                </div>
                <div className="space-y-4">
                    {recents.length == 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                            <FolderOpen className="h-12 w-12 mb-3" />
                            <p className="text-lg font-medium">No recent files</p>
                            <p className="text-sm text-slate-400 mt-1">
                                Your recent items will appear here.
                            </p>
                        </div>
                    )}
                    {recents.map((r, i) => {
                        const name = r.name
                        const navItem = navItems.find(f => f.id === r.type)
                        const Icon = navItem?.icon || FileText

                        const onRecentClick = () => {
                            if (navItem?.id === "pics") {
                                setImage(r.data)
                            }
                            if (navItem?.id === "docs") {
                                setDocs(r.data)
                            }
                            if (navItem?.id === "sheets") {
                                setSheets(r.data)
                            }
                            if (navItem) setLoc(navItem.href)
                        }

                        return (
                            <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                                onClick={onRecentClick}>
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${navItem?.color}`}>
                                        <Icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-800">{name}</h4>
                                        <p className="text-xs text-slate-400">Edited {i * 2} hours ago</p>
                                    </div>
                                </div>
                                <div className="text-slate-400">
                                    <MoreVertical size={20} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};
