import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Save, Underline } from "lucide-react";
import { useRef } from "react";
import { useRecentFiles } from "../utils/hooks";
import { useAtom } from "jotai";
import { docsDataAtom } from "../utils/state";

export const Docs = () => {
    const [content, setContent] = useAtom(docsDataAtom);
    const editorRef = useRef<HTMLDivElement>(null);
    const { addRecent } = useRecentFiles()

    const handleCommand = (command: any, value = undefined) => {
        if (command == "<h1>") {
            setFontSize("32px")
            return
        }
        if (command == "<h2>") {
            setFontSize("24px")
            return
        }
        if (command == "<h3>") {
            setFontSize("16px")
            return
        }
        if (command == "<p>") {
            setFontSize("")
            return
        }
        document.execCommand(command, false, value);
        if (editorRef.current) editorRef.current.focus();
    };

    const setFontSize = (newSize = "20px") => {
        const sel = window.getSelection();
        if (!sel?.rangeCount) return;

        const range = sel.getRangeAt(0);
        const contents = range.cloneContents();

        const spans = [...contents.querySelectorAll("span[style*='font-size']")] as HTMLSpanElement[];
        if (spans.length > 0) {
            spans.forEach(span => {
                while (span.firstChild) {
                    span.parentNode!.insertBefore(span.firstChild, span);
                }
                span.remove();
            });

            range.deleteContents();
            range.insertNode(contents);
            return;
        }
        if (spans.length > 0) {
            spans.forEach(span => {
                span.style.fontSize = newSize;
            });
            range.deleteContents();
            range.insertNode(contents);
            return;
        }

        let node = sel.anchorNode;
        while (node && node !== document && node.nodeType === 1) {
            const snode = node as HTMLSpanElement
            if (snode.style && snode.style.fontSize) {
                snode.style.fontSize = newSize;
                return;
            }
            node = node.parentNode;
        }
        const wrapper = document.createElement("span");
        wrapper.style.fontSize = newSize;
        wrapper.appendChild(contents);
        range.deleteContents();
        range.insertNode(wrapper);
    };

    const handlePrint = () => {
        addRecent({ name: `Document on:`, data: content, type: "docs", date: Date.now() })
        window.print();
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 w-full animate-fade-in">
            {/* Toolbar */}
            <div className="bg-white border-b border-slate-200 p-2 flex flex-wrap items-center gap-2 shadow-sm sticky top-0 z-10 print:hidden">
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                    <button onClick={() => handleCommand('bold')} className="p-2 hover:bg-white hover:shadow rounded text-slate-600 transition-all" title="Bold">
                        <Bold size={18} />
                    </button>
                    <button onClick={() => handleCommand('italic')} className="p-2 hover:bg-white hover:shadow rounded text-slate-600 transition-all" title="Italic">
                        <Italic size={18} />
                    </button>
                    <button onClick={() => handleCommand('underline')} className="p-2 hover:bg-white hover:shadow rounded text-slate-600 transition-all" title="Underline">
                        <Underline size={18} />
                    </button>
                </div>
                <div className="w-px h-6 bg-slate-300 mx-2"></div>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                    <button onClick={() => handleCommand('justifyLeft')} className="p-2 hover:bg-white hover:shadow rounded text-slate-600 transition-all">
                        <AlignLeft size={18} />
                    </button>
                    <button onClick={() => handleCommand('justifyCenter')} className="p-2 hover:bg-white hover:shadow rounded text-slate-600 transition-all">
                        <AlignCenter size={18} />
                    </button>
                    <button onClick={() => handleCommand('justifyRight')} className="p-2 hover:bg-white hover:shadow rounded text-slate-600 transition-all">
                        <AlignRight size={18} />
                    </button>
                </div>
                <div className="w-px h-6 bg-slate-300 mx-2"></div>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => handleCommand('<h1>')}
                        className="px-2 py-1.5 hover:bg-white hover:shadow rounded text-slate-600 text-sm font-semibold transition-all"
                    >
                        H1
                    </button>

                    <button
                        onClick={() => handleCommand('<h2>')}
                        className="px-2 py-1.5 hover:bg-white hover:shadow rounded text-slate-600 text-sm font-semibold transition-all"
                    >
                        H2
                    </button>

                    <button
                        onClick={() => handleCommand('<h3>')}
                        className="px-2 py-1.5 hover:bg-white hover:shadow rounded text-slate-600 text-sm font-semibold transition-all"
                    >
                        H3
                    </button>
                    <button
                        onClick={() => handleCommand('<p>')}
                        className="px-2 py-1.5 hover:bg-white hover:shadow rounded text-slate-600 text-sm font-semibold transition-all"
                    >
                        P
                    </button>
                </div>

                <div className="flex-1"></div>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-md shadow-blue-200"
                >
                    <Save size={16} />
                    <span>Save / Print PDF</span>
                </button>
            </div>

            {/* Page Container */}
            <div className="flex- min-h-[calc(100%-50px)] w-full overflow-auto p-8 flex justify-center bg-slate-100/50 print:p-0 print:bg-white" >
                <div
                    ref={editorRef}
                    className="w-full bg-white shadow-lg print:shadow-none p-24 outline-none text-slate-800 prose prose-slate max-w-none"
                    contentEditable
                    suppressContentEditableWarning
                    dangerouslySetInnerHTML={{ __html: content }}
                    onBlur={(e) => setContent(e.currentTarget.innerHTML)}
                    style={{ fontFamily: 'Times New Roman, serif', fontSize: '12pt' }}
                />
            </div>
        </div>
    );
};
