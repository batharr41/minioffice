import { Download, Grid3X3 } from "lucide-react";
import { useState } from "react";
import { useSolver } from "./use_solver";
import { CHARACTERS } from "../utils/data";
import { useRecentFiles } from "../utils/hooks";
import { COL_COUNT, sheetsDataAtom } from "../utils/state";
import { useAtom } from "jotai";

const cols = CHARACTERS.slice(0, COL_COUNT)

export const Sheets = () => {
    const [idx, setCell] = useState([0, 0])
    const { solve } = useSolver()
    const { addRecent } = useRecentFiles()

    const [sheetData, setSheetData] = useAtom(sheetsDataAtom);

    const cells = sheetData.cells
    const setCells = (cells: typeof sheetData.cells) => {
        setSheetData({ ...sheetData, cells })
    }

    const formulas = sheetData.formulas
    const setFormulas = (formulas: typeof sheetData.formulas) => {
        setSheetData({ ...sheetData, formulas })
    }

    const getFormular = () => {
        console.log('seda', formulas[0])
        return formulas[idx[0]][idx[1]] || ''
    }

    const updateFormular = (val: string) => {
        const forms = [...formulas]
        forms[idx[0]] = [...forms[idx[0]]]
        forms[idx[0]][idx[1]] = val
        setFormulas(forms)
        console.log("update", val, forms)
    }

    const runSolver = () => {
        solve({ cells, setCells, formulas })
    }


    const handleChange = (row: number, col: number, value: string) => {
        const newData = [...cells];
        newData[row] = [...newData[row]];
        newData[row][col] = value;
        setCells(newData);
        solve({ cells: newData, setCells: setCells, formulas })
    };

    const exportCSV = () => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + cells.map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "spreadsheet_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        addRecent({ name: `Sheet On:`, data: sheetData, type: "sheets", date: Date.now() })
    };

    const onCellClicked = (row: number, col: number) => {
        setCell([row, col])
    }
    return (
        <div className="flex flex-col h-full bg-white w-full animate-fade-in">
            <div className="border-b border-slate-200 p-3 flex justify-between items-center bg-white shadow-sm z-10">
                <div className="flex gap-3 " >
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded flex items-center justify-center">
                            <Grid3X3 size={20} />
                        </div>
                        <h2 className="font-semibold text-slate-700">Untitled Sheet</h2>
                    </div>
                    <input className="outline-1 outline-slate-300 rounded-sm px-2 y-1" placeholder="=formulat(A1:C1)"
                        value={getFormular()} onChange={e => updateFormular(e.target.value)}
                        onBlur={() => runSolver()} onKeyDown={e => e.key.toLowerCase() === "enter" && runSolver()}
                    />
                </div>
                <button
                    onClick={exportCSV}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-md shadow-emerald-200"
                >
                    <Download size={16} />
                    <span>Export CSV</span>
                </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-50">
                <div className="inline-block min-w-full">
                    {/* Header Row */}
                    <div className="flex sticky top-0 z-10 shadow-sm">
                        <div className="w-12 bg-slate-100 border-r border-b border-slate-300"></div>
                        {cols.map((col) => (
                            <div key={col} className="w-32 bg-slate-100 border-r border-b border-slate-300 p-2 text-center font-bold text-slate-500 text-sm">
                                {col}
                            </div>
                        ))}
                    </div>

                    {/* Data Rows */}
                    {cells.map((row, rIndex) => (
                        <div key={rIndex} className="flex group"
                        >
                            <div className="w-12 bg-slate-50 border-r border-b border-slate-200 p-2 text-center text-xs text-slate-400 font-mono flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-500">
                                {rIndex + 1}
                            </div>
                            {row.map((cell, cIndex) => {

                                const hasForm = formulas[rIndex][cIndex]
                                const isActive = rIndex == idx[0] && cIndex === idx[1]

                                return <div onClick={() => onCellClicked(rIndex, cIndex)}
                                    className={isActive ? `outline-1 outline-blue-500` : ""} >
                                    <input
                                        key={`${rIndex}-${cIndex}`}
                                        value={cell}
                                        onChange={(e) => handleChange(rIndex, cIndex, e.target.value)}
                                        className={` w-32 border-r border-b  p-2 text-sm text-slate-700 focus:outline-none focus:bg-blue-50 focus:border-blue-300 transition-colors 
                                            ${hasForm ? "border-emerald-600" : "border-slate-200"}`}
                                    />
                                </div>
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
