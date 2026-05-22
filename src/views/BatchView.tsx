import { useState } from 'react';
import { BATCH_DATA, ALPHABET_PDBS } from '../data.ts';
import { RecommendationPill } from '../components/ui.tsx';
import { ChevronDown, Plus, X as XIcon, Download, SlidersHorizontal } from 'lucide-react';

export function BatchView({ onGoToSingle }: { onGoToSingle: (pdb: string) => void }) {
  const [selectedPDBs, setSelectedPDBs] = useState<string[]>(ALPHABET_PDBS);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-300">
      <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
        <div className="bg-slate-50 px-6 py-5 border-b border-slate-200">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 mb-1">Batch triage</h2>
          <p className="text-slate-500 text-sm mb-6">Rank a set of test-split PDBs by their defensible predicted pK.</p>

          <div className="flex items-start gap-4 mb-4">
            <div className="flex-1">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Selected PDB IDs ({selectedPDBs.length})
              </div>
              <div className="flex flex-wrap gap-2 text-sm font-mono">
                {selectedPDBs.map(id => (
                  <span key={id} className="bg-white border border-slate-200 px-2 flex items-center gap-1 rounded text-slate-700">
                    [{id}]
                  </span>
                ))}
                <button className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-sans font-medium px-2 ml-2">
                  <Plus size={14} /> Add
                </button>
                <button 
                  onClick={() => setSelectedPDBs([])}
                  className="text-slate-500 hover:text-slate-700 flex items-center gap-1 font-sans font-medium px-2"
                >
                  <XIcon size={14} /> Clear
                </button>
              </div>
            </div>
            
            <div className="flex border border-slate-200 rounded divide-x divide-slate-200 bg-white font-medium text-sm text-slate-600 shadow-sm shrink-0">
               <button className="px-3 py-1.5 hover:bg-slate-50">Variant: v1b ▼</button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-4 text-sm font-medium">
              <button className="text-indigo-600 border border-indigo-200 bg-indigo-50 px-3 py-1.5 rounded hover:bg-indigo-100 transition-colors flex items-center gap-2">
                 <Plus size={14} /> Pick 20 random
               </button>
               <button className="border border-slate-200 bg-white px-3 py-1.5 rounded hover:bg-slate-50 text-slate-600">
                 Import CSV
               </button>
               <label className="flex items-center gap-2 text-slate-600 cursor-pointer pl-4">
                 <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
                 Include agent evaluation <span className="text-slate-400 font-mono text-xs">(~$0.20 ea)</span>
               </label>
            </div>
            <div className="flex items-center gap-4 text-sm">
               <span className="text-slate-500 font-mono">Est cost: $2.40, ~4 min</span>
               <button className="bg-slate-900 text-white px-4 py-2 rounded-md hover:bg-slate-800 font-semibold shadow-sm">
                 Run batch
               </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
                <button className="flex items-center gap-1.5 hover:text-slate-900 px-2 py-1 rounded border border-transparent hover:border-slate-200 hover:bg-slate-50">
                  <SlidersHorizontal size={14} />
                  Sort: recommendation <ChevronDown size={14}/>
                </button>
                <div className="flex gap-4 border-l border-slate-200 pl-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-600" /> trust
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-slate-300 text-amber-600 focus:ring-amber-600" /> review
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer opacity-50">
                    <input type="checkbox" className="rounded border-slate-300 text-rose-600 focus:ring-rose-600" /> discard
                  </label>
                </div>
             </div>
             <div className="text-sm text-slate-500 font-mono">12/12 shown</div>
          </div>

          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50/50 text-slate-500">
                <th className="font-semibold py-3 px-4 font-sans border-r border-slate-200">PDB</th>
                <th className="font-semibold py-3 px-4 font-sans text-right">pred</th>
                <th className="font-semibold py-3 px-4 font-sans text-right border-r border-slate-200">|Δ|</th>
                <th className="font-semibold py-3 px-4 font-sans border-r border-slate-200">regex</th>
                <th className="font-semibold py-3 px-4 font-sans border-r border-slate-200">agent</th>
                <th className="font-semibold py-3 px-4 font-sans">supporting evidence</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[13px]">
              {BATCH_DATA.map((row, i) => (
                <tr 
                  key={row.pdb} 
                  onClick={() => onGoToSingle(row.pdb)}
                  className={`border-b border-slate-100 hover:bg-indigo-50/50 cursor-pointer group ${row.pdb === '2X3K' ? 'bg-slate-100/80 shadow-[inset_4px_0_0_0_#94a3b8]' : ''}`}
                >
                  <td className="py-2.5 px-4 font-semibold text-slate-700 border-r border-slate-200 group-hover:text-indigo-700">{row.pdb}</td>
                  <td className="py-2.5 px-4 text-right text-slate-600">{row.pred.toFixed(2)}</td>
                  <td className="py-2.5 px-4 text-right text-slate-500 border-r border-slate-200">{row.delta.toFixed(2)}</td>
                  <td className="py-2.5 px-4 text-slate-500 border-r border-slate-200 tracking-tight">{row.regex}</td>
                  <td className="py-2.5 px-4 border-r border-slate-200">
                    <RecommendationPill type={row.recommendation} />
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-sans text-sm truncate max-w-[280px]">
                    {row.evidence}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex flex-col gap-6">
            <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
              <span className="text-rose-500">↑</span> 2X3K passes regex but agent rejects. Click row for full trace.
            </p>

            <div className="flex gap-4">
               <button className="border border-slate-200 bg-white text-slate-600 font-medium text-sm px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2 shadow-sm">
                 <Download size={14} /> Export selected as CSV
               </button>
               <button className="font-medium text-sm px-4 py-2 rounded-md hover:bg-indigo-50 text-indigo-700 bg-indigo-50/50 border border-indigo-100 flex items-center gap-2">
                 Send only "trust" to assay queue (mock)
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
