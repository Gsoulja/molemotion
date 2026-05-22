import { ChevronDown, Play, Repeat, Box, Activity } from 'lucide-react';
import { RecommendationPill, VerifierMark, Citation, ScoreBar, AgentTrace } from '../components/ui.tsx';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_CHART_DATA } from '../data.ts';

export function SingleView() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300">
      
      {/* Top Toolbar */}
      <div className="flex items-center gap-6 border border-slate-200 bg-white rounded-md px-4 py-3 shadow-sm text-sm">
        <label className="flex items-center gap-3 font-semibold text-slate-700">
          PDB ID
          <div className="border border-slate-200 bg-slate-50 rounded px-2 py-1 flex items-center font-mono font-medium text-slate-600 cursor-pointer hover:border-slate-300">
            1A1B <ChevronDown size={14} className="ml-2 text-slate-400" />
          </div>
        </label>
        
        <div className="w-px h-6 bg-slate-200"></div>
        
        <label className="flex items-center gap-3 font-semibold text-slate-700">
          Variant
          <div className="flex border border-slate-200 rounded divide-x divide-slate-200 font-mono text-xs overflow-hidden">
             <button className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500">v1a</button>
             <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 font-semibold shadow-[calc(0)_2px_2px_0_inset_#c7d2fe]">v1b</button>
          </div>
        </label>

        <div className="ml-auto">
           <button className="bg-slate-900 text-white px-5 py-1.5 rounded-md hover:bg-slate-800 font-semibold shadow-sm text-sm">
             Predict
           </button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_minmax(0,1.2fr)] gap-6">
        {/* Left Column: Prediction & Rationale */}
        <div className="flex flex-col gap-6">
          
          <div className="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden">
             <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex items-center gap-2">
               <Activity size={14} className="text-slate-500" />
               <span className="font-semibold text-slate-700 text-sm">Prediction</span>
             </div>
             <div className="p-4 grid grid-cols-[140px_1fr] gap-y-2 text-sm font-sans">
                <span className="text-slate-500">Predicted pK</span>   <span className="font-mono font-semibold text-slate-900">6.42</span>
                <span className="text-slate-500">Actual pK</span>      <span className="font-mono text-slate-600">6.31</span>
                <span className="text-slate-500">|Δ|</span>            <span className="font-mono text-emerald-600">0.11</span>
                <span className="text-slate-500">Variant</span>        <span className="font-mono text-slate-600">v1b (hybrid)</span>
                <span className="text-slate-500">Model version</span>  <span className="font-mono text-slate-600 text-xs">v1b-2026-05-22</span>
             </div>
          </div>

          <div className="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden flex-1 flex flex-col">
             <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex justify-between items-center">
               <span className="font-semibold text-slate-700 text-sm tracking-tight">Rationale (regex verified)</span>
               <span className="text-xs text-slate-500 font-mono bg-slate-200 px-1.5 py-0.5 rounded">3/4 (75%)</span>
             </div>
             <div className="p-5 text-sm leading-relaxed text-slate-700 font-sans flex text-wrap flex-col gap-4 bg-slate-50/30 grow">
                <p>
                  During the trajectory the interaction energy averages 
                  <span className="font-mono mx-1 bg-white border border-slate-200 px-1 rounded">-37.2 kcal/mol</span>
                  <VerifierMark status="pass" /> and stabilises after frame 20. <VerifierMark status="pass" />
                </p>
                <p>
                  Ligand RMSD remains under 
                  <span className="font-mono mx-1 bg-white border border-slate-200 px-1 rounded decoration-rose-400 decoration-wavy underline-offset-4 underline">2.5 Å</span>
                  <VerifierMark status="fail" /> 
                  <span className="text-xs text-rose-500 ml-1 font-mono">(max=3.10)</span>
                  with buried SASA holding above 
                  <span className="font-mono mx-1 bg-white border border-slate-200 px-1 rounded">500 Å²</span>
                   <VerifierMark status="pass" />
                </p>
                <p>The pose is stable. <VerifierMark status="warn" /></p>
             </div>
          </div>

        </div>

        {/* Right Column: 3D View & Channels */}
        <div className="flex flex-col gap-6">
          
           <div className="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden h-[340px] flex flex-col">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex items-center justify-between">
                 <span className="font-semibold text-slate-700 text-sm flex items-center gap-2"><Box size={14} className="text-slate-500" /> 3D pocket view</span>
                 <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 transition">
                      <Play size={12} className="fill-slate-700" /> play
                    </button>
                    <button className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-600 transition">
                      <Repeat size={12} /> loop
                    </button>
                 </div>
              </div>
              <div className="grow bg-[#1a1b26] relative overflow-hidden flex flex-col items-center justify-center border-b border-slate-800">
                <div className="absolute top-4 left-4 flex flex-col gap-1 text-xs font-mono font-medium drop-shadow-md z-30">
                   <div className="flex items-center gap-2 text-slate-300"><div className="w-3 h-3 rounded-full border border-slate-400 bg-slate-500/20"></div> protein surface (gray/red)</div>
                   <div className="flex items-center gap-2 text-orange-400"><div className="w-3 h-3 rounded-sm border border-orange-500 bg-orange-500/20"></div> ligand sticks (orange)</div>
                   <div className="flex items-center gap-2 text-amber-200"><div className="w-3 h-0.5 rounded-sm bg-amber-200 border-dashed border-b border-amber-400"></div> motion vector</div>
                </div>
                {/* Simulated 3D pocket & conformational motion */}
                <div className="relative w-full h-full flex items-center justify-center opacity-90 mt-4">
                  <div className="relative w-56 h-56">
                    {/* Gray surface blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-slate-600 rounded-[40%_65%_70%_35%] mix-blend-screen blur-[2px] opacity-90 shadow-2xl"></div>
                    {/* Red surface areas (inhibitor binding site) */}
                    <div className="absolute top-8 right-12 w-20 h-20 bg-rose-600/80 rounded-full blur-[4px] mix-blend-screen"></div>
                    <div className="absolute bottom-10 left-10 w-24 h-24 bg-rose-700/60 rounded-full blur-[6px] mix-blend-screen"></div>
                    {/* Blue surface areas */}
                    <div className="absolute top-12 left-12 w-16 h-16 bg-blue-600/70 rounded-full blur-[4px] mix-blend-screen"></div>

                    {/* Ligand stick model */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10 scale-[2]">
                        <div className="w-5 h-1 bg-slate-200 rotate-45 transform origin-right shadow-sm"></div>
                        <div className="w-2 h-2 rounded-full bg-orange-400 ring-2 ring-orange-200/50 shadow-[0_0_10px_rgba(251,146,60,0.8)] z-10"></div>
                        <div className="w-6 h-1 bg-slate-300 -rotate-12 transform origin-left shadow-sm"></div>
                        <div className="absolute top-2 w-1 h-3 bg-slate-200 rotate-[30deg]"></div>
                    </div>

                    {/* Motion vector arrow */}
                    <svg className="absolute -top-2 right-4 w-32 h-32 overflow-visible z-20 pointer-events-none drop-shadow-lg" viewBox="0 0 100 100">
                        <path d="M 10,70 Q 40,-10 90,30" fill="none" stroke="#fde68a" strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#motion-arrow)"/>
                        <defs>
                          <marker id="motion-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 8 5 L 0 9 z" fill="#fde68a" />
                          </marker>
                        </defs>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 h-10 px-4 flex items-center justify-between text-xs font-mono text-slate-400">
                 <span className="cursor-pointer hover:text-white">◀</span>
                 <div className="flex-1 mx-4 h-1 bg-slate-700 rounded overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[47%]"></div>
                 </div>
                 <span className="cursor-pointer hover:text-white">▶</span>
                 <span className="ml-4 w-12 text-right">47/99</span>
              </div>
           </div>

           <div className="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden flex-1 flex flex-col">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex items-center justify-between">
                 <span className="font-semibold text-slate-700 text-sm tracking-tight">Per-frame channels</span>
                 <span className="text-xs font-mono text-indigo-500">cursor=47</span>
              </div>
              <div className="p-4 grow font-mono text-xs text-slate-500 relative min-h-[260px]">
                 <div className="absolute left-1/2 top-4 bottom-4 w-px bg-indigo-500/50 z-10 -ml-1"></div>
                 <div className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={MOCK_CHART_DATA}>
                        <Line type="monotone" dataKey="rmsd" stroke="#f43f5e" dot={false} strokeWidth={1.5} />
                        <Line type="monotone" dataKey="energy" stroke="#3b82f6" dot={false} strokeWidth={1.5} />
                        <Line type="monotone" dataKey="bsasa" stroke="#8b5cf6" dot={false} strokeWidth={1.5} />
                      </LineChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="flex gap-4 mt-2 justify-center">
                    <span className="text-rose-500">── RMSD</span>
                    <span className="text-blue-500">── energy</span>
                    <span className="text-violet-500">── bSASA</span>
                 </div>
              </div>
           </div>

        </div>
      </div>

      {/* Bottom Area: Agent Verdict */}
      <div className="border border-indigo-200 bg-[#fbfbfe] rounded-md shadow-sm overflow-hidden relative">
        <div className="absolute top-0 left-0 bottom-0 w-1 bg-indigo-500"></div>
        <div className="p-6 pl-8">
           <h3 className="font-semibold text-slate-800 mb-6 flex items-center gap-2">
             Independent agent verdict
           </h3>

           <div className="mb-6 flex gap-4 items-center">
             <span className="text-slate-500 text-sm font-medium">Recommendation:</span>
             <RecommendationPill type="trust" />
           </div>

           <div className="flex flex-col gap-2.5 mb-8 max-w-3xl">
             <ScoreBar label="Structural" score={0.85} description="cluster_poses: 1 dominant pose" />
             <ScoreBar label="Physical" score={0.72} description="vina: -7.2, agrees within 0.3 pK" />
             <ScoreBar label="Literature" score={0.90} description="PDBbind: kinase family, residence" />
             <ScoreBar label="Chemical" score={0.65} description="LE=0.40, plausible for 280Da ligand" />
           </div>

           <AgentTrace steps={[
             { tool: 'lookup_split', result: '"test"' },
             { tool: 'rag_query', result: '6 chunks retrieved, 0 filtered for leak' },
             { tool: 'cluster_poses(k=3)', result: '84 / 11 / 5 frames → 1 dominant cluster' },
             { tool: 'vina_rescore(f=47)', result: '-7.2 kcal/mol  (~ pK 5.3)' },
             { tool: 'hbond_persistence', result: 'Lys-145↔ligand-N1 in 94% of frames' },
             { tool: 'ligand_descriptors', result: 'MW=283, LogP=2.1, LE=0.40' },
           ]} />

           <div className="mt-8 mb-8 text-sm font-sans">
              <h4 className="font-semibold text-slate-700 mb-3 tracking-tight flex items-center"><ChevronDown size={14} className="mr-1 -ml-1 text-slate-400" /> Citations</h4>
              <ul className="pl-5 space-y-2 text-slate-600">
                <li><Citation>PDBbind_1A1B_binding_mode</Citation> kinase ATP pocket, Lys-145 conserved</li>
                <li><Citation>uniprot_P00734</Citation> serine/threonine kinase family</li>
              </ul>
           </div>

           <div className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-700 font-sans shadow-sm">
             <div className="font-semibold mb-2">Caveats:</div>
             <ul className="space-y-1 text-slate-600 pl-4 list-disc marker:text-slate-400">
               <li>Train/test split: test <VerifierMark status="pass" /> (model did not train on this PDB)</li>
               <li>Prior-knowledge probe: Claude returned "unknown" without RAG <VerifierMark status="pass" /></li>
               <li>RAG label-filter: 2 chunks containing Kd values were excluded <VerifierMark status="pass" /></li>
             </ul>
           </div>

           <div className="p-5 border-l-2 border-amber-400 bg-amber-50 rounded-r-md text-sm">
              <div className="font-semibold text-amber-900 mb-1">Hypothesis surfaced by agent:</div>
              <p className="text-amber-800 font-medium leading-relaxed max-w-2xl">
                "Lys-145 is the load-bearing interaction. Predicted mutation sensitive site: 
                <span className="bg-amber-200/50 px-1 mx-1 rounded border border-amber-300 font-mono text-[13px]">K145A</span> 
                should reduce affinity by ≥1.5 pK."
              </p>
           </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="border border-slate-200 bg-white text-slate-600 font-medium text-sm px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2 shadow-sm">
          Show baselines <ChevronDown size={14} className="opacity-50" />
        </button>
        <button className="border border-slate-200 bg-white text-slate-600 font-medium text-sm px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2 shadow-sm">
          Compare to v1a ⇄
        </button>
        <button className="ml-auto font-medium text-sm px-4 py-2 rounded-md hover:bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center bg-indigo-50/50">
          Export trace as JSON
        </button>
      </div>
      
    </div>
  );
}
