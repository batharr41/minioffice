import { Download, ImageIcon, Monitor, Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { useRecentFiles } from "../utils/hooks";
import { useAtom } from "jotai";
import { imageDataAtom } from "../utils/state";

export const Pics = () => {
    const [image, setImage] = useAtom(imageDataAtom)
    const [filters, setFilters] = useState({
        brightness: 100,
        contrast: 100,
        grayscale: 0,
        blur: 0,
        sepia: 0
    } as Record<string, number>);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { addRecent } = useRecentFiles()

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files![0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target!.result as string
                addRecent({ name: file.name, data: dataUrl, type: "pics", date: Date.now() })
                setImage(dataUrl);
            }
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;

        const ctx = canvas.getContext('2d')!;
        const img = new Image();
        img.src = image;
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            // Apply filters in canvas context
            ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px) sepia(${filters.sepia}%)`;
            ctx.drawImage(img, 0, 0);

            const link = document.createElement('a');
            link.download = 'edited-image.png';
            link.href = canvas.toDataURL();
            link.click();
        };
    };

    return (
        <div className="flex h-full bg-slate-900 w-full text-white animate-fade-in">
            {/* Sidebar Controls */}
            <div className="w-80 bg-slate-800 border-r border-slate-700 p-6 flex flex-col gap-6 shadow-xl z-10 overflow-y-auto">
                <div>
                    <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                        <ImageIcon className="text-purple-400" /> PixelStudio
                    </h2>
                    <p className="text-xs text-slate-400">Advanced Filters</p>
                </div>

                {!image && (
                    <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center bg-slate-800/50 hover:bg-slate-700/50 transition-colors">
                        <input type="file" onChange={handleImageUpload} className="hidden" id="img-upload" accept="image/*" />
                        <label htmlFor="img-upload" className="cursor-pointer flex flex-col items-center gap-2">
                            <div className="p-3 bg-slate-700 rounded-full text-purple-400 mb-2">
                                <Plus size={24} />
                            </div>
                            <span className="text-sm font-medium">Upload Image</span>
                        </label>
                    </div>
                )}

                {image && (
                    <>
                        <div className="space-y-6">
                            {[
                                { label: 'Brightness', key: 'brightness', min: 0, max: 200, unit: '%' },
                                { label: 'Contrast', key: 'contrast', min: 0, max: 200, unit: '%' },
                                { label: 'Grayscale', key: 'grayscale', min: 0, max: 100, unit: '%' },
                                { label: 'Sepia', key: 'sepia', min: 0, max: 100, unit: '%' },
                                { label: 'Blur', key: 'blur', min: 0, max: 10, unit: 'px' },
                            ].map((f) => (
                                <div key={f.key}>
                                    <div className="flex justify-between mb-2 text-xs font-medium text-slate-300">
                                        <label>{f.label}</label>
                                        <span>{filters[f.key]}{f.unit}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min={f.min}
                                        max={f.max}
                                        value={filters[f.key]}
                                        onChange={(e) => setFilters({ ...filters, [f.key]: Number(e.target.value) })}
                                        className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-purple-500"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-auto pt-6 border-t border-slate-700 flex flex-col gap-3">
                            <button
                                onClick={handleSave}
                                className="w-full py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-medium shadow-lg shadow-purple-900/50 transition-all flex justify-center items-center gap-2"
                            >
                                <Download size={18} /> Save Image
                            </button>
                            <button
                                onClick={() => setImage("")}
                                className="w-full py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-all flex justify-center items-center gap-2 text-slate-300"
                            >
                                <X size={18} /> Close File
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Canvas Area */}
            <div className="flex-1 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] bg-slate-900 flex items-center justify-center p-8 overflow-hidden relative">
                {!image ? (
                    <div className="text-slate-600 flex flex-col items-center">
                        <Monitor size={64} className="mb-4 opacity-20" />
                        <p>No image loaded</p>
                    </div>
                ) : (
                    <div className="relative shadow-2xl shadow-black/50">
                        <img
                            src={image}
                            alt="Editing"
                            className="max-w-full max-h-[80vh] object-contain rounded-sm border border-slate-700"
                            style={{
                                filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px) sepia(${filters.sepia}%)`
                            }}
                        />
                        {/* Hidden canvas for saving */}
                        <canvas ref={canvasRef} className="hidden" />
                    </div>
                )}
            </div>
        </div>
    );
};
