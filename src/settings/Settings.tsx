import { useAtom } from "jotai";
import { configAtom } from "../utils/state";
import { useState } from "react";
import { Check, Info, Save, User } from "lucide-react";

export const Settings = () => {
    const [config, setConfig] = useAtom(configAtom)
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const update = (key: string, val: string) => {
        setConfig({ ...config, [key]: val })
    }

    return (
        <div className="p-8 md:p-12 max-w-4xl mx-auto w-full animate-fade-in overflow-y-auto h-full">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Settings</h1>
                <p className="text-slate-500">Manage your preferences and view application information.</p>
            </header>

            <div className="grid gap-8">
                {/* Personalization Section */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <User size={24} />
                        </div>
                        <h2 className="text-xl font-semibold text-slate-800">Personalization</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Display Name</label>
                            <input
                                type="text"
                                value={config.userName}
                                onChange={(e) => update("userName", e.target.value)}
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                placeholder="Enter your name"
                            />
                            <p className="text-xs text-slate-400">This is used for greetings on the dashboard.</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Default Project Name</label>
                            <input
                                type="text"
                                value={config.projectName}
                                onChange={(e) => update("projectName", e.target.value)}
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                placeholder="Untitled Project"
                            />
                            <p className="text-xs text-slate-400">Default title for new files.</p>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                        <button
                            onClick={handleSave}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all ${saved
                                ? 'bg-green-500 text-white shadow-green-200'
                                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200'
                                } shadow-lg`}
                        >
                            {saved ? <Check size={18} /> : <Save size={18} />}
                            {saved ? 'Changes Saved' : 'Save Changes'}
                        </button>
                    </div>
                </div>

                {/* App Info Section */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                            <Info size={24} />
                        </div>
                        <h2 className="text-xl font-semibold text-slate-800">Application Info</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-3 border-b border-slate-100">
                            <span className="text-slate-500">App Name</span>
                            <span className="font-medium text-slate-800">Mini Office</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-slate-100">
                            <span className="text-slate-500">Version</span>
                            <span className="font-medium text-slate-800">1.0.1 (Stable)</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-slate-100">
                            <span className="text-slate-500">Framework</span>
                            <span className="font-medium text-slate-800">React + Tailwind</span>
                        </div>
                        <div className="flex justify-between items-center py-3">
                            <span className="text-slate-500">Author</span>
                            <span className="font-medium text-slate-800">Bathar Bilal</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
