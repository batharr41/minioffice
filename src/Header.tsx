import { useAtomValue } from 'jotai'
import { useUrlData } from './utils/hooks'
import { configAtom } from './utils/state'

export function Header() {
    const { page, navItem } = useUrlData()
    const config = useAtomValue(configAtom)

    return (
        <div className="h-12 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 print:hidden z-10">
            <div className="flex items-center gap-2 text-sm text-slate-500">
                <span className="font-semibold text-slate-700 capitalize">
                    {navItem?.label}
                </span>
                {!["home", "settings"].includes(page) && (
                    <>
                        <span>/</span>
                        <span className="text-slate-400">{config.projectName}</span>
                    </>
                )}
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Online</span>
                <span>v2.0.1</span>
                <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                </div>
            </div>
        </div>
    )
}
