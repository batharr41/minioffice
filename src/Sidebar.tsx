import { Cpu, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";
import { navItems, useUrlData } from "./utils/hooks";

export const Sidebar = () => {
    const [loc] = useLocation()
    const { page } = useUrlData()
    console.log('loc', loc, page)

    return (
        <div className="w-20 bg-slate-900 flex flex-col items-center py-6 text-white shrink-0 shadow-xl z-20 print:hidden">
            <div className="mb-8 p-2 rounded-xl shadow-lg shadow-blue-500/20">
                {/* <Cpu size={28} /> */}
                <img src="/logo.png" className="w-[40px]" />
            </div>
            <nav className="flex-1 flex flex-col gap-4 w-full">
                {navItems.slice(0, 4).map((item) => {
                    const isActive = item.id === page
                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={`relative group p-3 mx-3 rounded-xl transition-all duration-300 flex justify-center ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <item.icon size={24} />
                            <span className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md z-50">
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
            <Link href="/settings" >
                <button className="p-3 text-slate-500 hover:text-white transition-colors">
                    <Settings size={24} />
                </button>
            </Link>
        </div>
    );
};