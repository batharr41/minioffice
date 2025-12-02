import { Cpu, FileText, Grid3X3, Home, ImageIcon, Settings } from "lucide-react";
import { useAtom } from "jotai";
import { activeTabAtom } from "./utils/state";

export const Sidebar = () => {
    const [activeApp, setActiveApp] = useAtom(activeTabAtom)

    const navItems = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'docs', icon: FileText, label: 'DocuWrite' },
        { id: 'sheets', icon: Grid3X3, label: 'GridSheet' },
        { id: 'pics', icon: ImageIcon, label: 'PixelStudio' },
    ];

    return (
        <div className="w-20 bg-slate-900 flex flex-col items-center py-6 text-white shrink-0 shadow-xl z-20 print:hidden">
            <div className="mb-8 p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30">
                <Cpu size={28} />
            </div>
            <nav className="flex-1 flex flex-col gap-4 w-full">
                {navItems.map((item) => {
                    const isActive = activeApp === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveApp(item.id as 'docs')}
                            className={`relative group p-3 mx-3 rounded-xl transition-all duration-300 flex justify-center ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <item.icon size={24} />
                            <span className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md z-50">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>
            <button className="p-3 text-slate-500 hover:text-white transition-colors">
                <Settings size={24} />
            </button>
        </div>
    );
};