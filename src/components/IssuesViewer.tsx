import React, { useState } from "react";
import { ShieldAlert, AlertCircle, Sparkles, Check, CheckCircle, Clock, Undo, ArrowLeft, Terminal } from "lucide-react";
import { ScanIssue, RunScanResponse } from "../types";

interface IssuesViewerProps {
  result: RunScanResponse;
  fileName: string;
  onBack: () => void;
}

export default function IssuesViewer({ result, fileName, onBack }: IssuesViewerProps) {
  const [fixedIssueIds, setFixedIssueIds] = useState<Set<string>>(new Set());
  const [activeIssueIndex, setActiveIssueIndex] = useState<number>(0);

  const handleFix = (id: string) => {
    setFixedIssueIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleUndo = (id: string) => {
    setFixedIssueIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const currentIssues = result.issues.map((issue, index) => ({
    ...issue,
    id: issue.id || `issue-${index}-${issue.line}-${issue.filePath.replace(/[^a-zA-Z0-9]/g, "-")}`
  }));
  const activeIssue = currentIssues[activeIssueIndex];

  // Dynamic recalculation of health score based on applied fixes!
  const fixedCount = fixedIssueIds.size;
  const initialDefectPoints = currentIssues.length * 15;
  const initialHealth = result.healthScore;
  const computedHealth = Math.min(100, initialHealth + Math.floor((fixedCount / Math.max(1, currentIssues.length)) * (100 - initialHealth)));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-black pb-4">
        <div className="space-y-1">
          <button
            id="btn-back-to-hub"
            onClick={onBack}
            className="flex items-center gap-1 text-xs font-mono font-black uppercase text-gray-500 hover:text-black mb-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Scanner Hub
          </button>
          <h1 className="text-2xl font-black uppercase tracking-tight flex items-center gap-2">
            REPOSITORY ANALYSIS : <span className="underline decoration-yellow-400 decoration-3 font-mono">{fileName}</span>
          </h1>
        </div>

        <div className="flex items-center gap-3 bg-white p-2 border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-mono text-xs">
          <span className="font-bold uppercase text-gray-500">Live Status:</span>
          {computedHealth === 100 ? (
            <span className="px-2 py-0.5 bg-emerald-400 text-black font-black uppercase border border-black">OPTIMAL PASS</span>
          ) : (
            <span className="px-2 py-0.5 bg-red-400 text-black font-black uppercase border border-black">DEGRADED (ACTION REQUIRED)</span>
          )}
        </div>
      </div>

      {/* Metrics Counter & Score Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Adjusted health metric block */}
        <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <span className="text-[10px] font-mono font-black uppercase text-gray-500">DYNAMIC HEALTH</span>
          <div className="my-3 flex items-baseline gap-2">
            <span className={`text-4xl font-mono font-black ${computedHealth > 85 ? "text-emerald-600" : "text-red-500"}`}>
              {computedHealth}%
            </span>
            <span className="text-xs text-gray-400 font-semibold uppercase">Uptime Score</span>
          </div>
          <div className="w-full bg-gray-200 border-2 border-black h-4 flex overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${computedHealth > 85 ? "bg-emerald-400" : "bg-red-400"}`}
              style={{ width: `${computedHealth}%` }}
            ></div>
          </div>
        </div>

        <div className="border-4 border-black bg-red-400 p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-[10px] font-mono font-black uppercase text-black opacity-80">🔥 CRITICAL LEVEL</span>
          <div className="text-4xl font-mono font-black mt-2">
            {Math.max(0, result.criticalCount - currentIssues.filter(i => i.severity === "critical" && fixedIssueIds.has(i.id)).length)}
          </div>
          <span className="text-[11px] font-semibold uppercase mt-1 block">Bugs Active</span>
        </div>

        <div className="border-4 border-black bg-amber-400 p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-[10px] font-mono font-black uppercase text-black opacity-80">⚠️ HIGH RISK VULNS</span>
          <div className="text-4xl font-mono font-black mt-2">
            {Math.max(0, result.highCount - currentIssues.filter(i => i.severity === "high" && fixedIssueIds.has(i.id)).length)}
          </div>
          <span className="text-[11px] font-semibold uppercase mt-1 block">Warnings Active</span>
        </div>

        <div className="border-4 border-black bg-indigo-200 p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-[10px] font-mono font-black uppercase text-black opacity-80">💡 OTHER FIXES SUGGESTED</span>
          <div className="text-4xl font-mono font-black mt-2">
            {Math.max(0, (result.mediumCount + result.lowCount) - currentIssues.filter(i => ["medium", "low"].includes(i.severity) && fixedIssueIds.has(i.id)).length)}
          </div>
          <span className="text-[11px] font-semibold uppercase mt-1 block">Total Patches</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Issues List Side */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Priority Action Items</h3>
            <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-black text-white">
              {fixedCount} / {currentIssues.length} RESOLVED
            </span>
          </div>

          <div className="space-y-3">
            {currentIssues.map((issue, index) => {
              const isFixed = fixedIssueIds.has(issue.id);
              const isActive = index === activeIssueIndex;

              let sevColor = "bg-red-400";
              if (issue.severity === "high") sevColor = "bg-amber-400";
              else if (issue.severity === "medium") sevColor = "bg-indigo-300";
              else if (issue.severity === "low") sevColor = "bg-stone-300";

              return (
                <div
                  key={issue.id}
                  id={`issue-item-${issue.id}`}
                  onClick={() => setActiveIssueIndex(index)}
                  className={`border-4 border-black p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer relative overflow-hidden ${
                    isActive ? "bg-amber-50" : "bg-white"
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <span className="text-[10px] font-mono text-gray-500 font-bold block max-w-[200px] truncate">
                      Line {issue.line} | {issue.filePath}
                    </span>
                    <span className={`px-2 py-0.5 font-mono text-[9px] font-black uppercase border-2 border-black ${sevColor}`}>
                      {issue.severity}
                    </span>
                  </div>

                  <h4 className={`text-sm font-black tracking-tight ${isFixed ? "line-through text-gray-400" : "text-black"}`}>
                    {issue.explanation}
                  </h4>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">
                      Type: <span className="text-black font-bold font-sans">{issue.issueType}</span>
                    </span>

                    {isFixed ? (
                      <span className="flex items-center gap-1.5 text-xs font-black text-emerald-600 uppercase">
                        <CheckCircle className="w-4 h-4 fill-emerald-100" /> Fixed
                      </span>
                    ) : (
                      <button
                        id={`btn-apply-fix-${issue.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFix(issue.id);
                        }}
                        className="px-2.5 py-1 bg-green-300 hover:bg-green-400 border-2 border-black text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                      >
                        Auto Fix
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Fix Preview Editor side */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-extrabold text-sm uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500 fill-current" /> Live Fix Preview (Diff Engine)
            </h3>
            <span className="px-2 py-0.5 bg-black text-white font-mono text-[10px] font-black uppercase">
              SANDBOX EDITOR
            </span>
          </div>

          {activeIssue ? (
            <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              {/* Header inside mock editor */}
              <div className="bg-stone-100 border-b-4 border-black p-3 flex items-center justify-between">
                <span className="font-mono text-xs font-black text-slate-800 flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> {activeIssue.filePath}
                </span>
                <span className="px-2 py-0.5 bg-red-400 text-black text-[9px] font-mono font-black rounded-none uppercase">
                  Line {activeIssue.line} Diff
                </span>
              </div>

              {/* Diff view matching rules editor exactly */}
              <div className="p-4 bg-neutral-950 font-mono text-xs space-y-4 min-h-[220px]">
                {/* Outgoing code row (Red lineout) */}
                <div className="border-l-4 border-red-500 bg-red-950/40 p-3 leading-relaxed">
                  <div className="text-[10px] text-red-400 uppercase font-bold mb-1">- RETROGRADE ORIGINAL</div>
                  <pre className="text-red-200 whitespace-pre-wrap selection:bg-red-800 line-through">
                    {activeIssue.originalCode}
                  </pre>
                </div>

                {/* Arrow joiner */}
                <div className="text-center font-mono font-black text-gray-500 select-none">
                  ▼ GEMINI AUTOKIT PROPOSED ACTION ▼
                </div>

                {/* Incoming code row (Green block) */}
                <div className="border-l-4 border-green-500 bg-green-950/40 p-3 leading-relaxed">
                  <div className="text-[10px] text-green-400 uppercase font-bold mb-1">+ DYNAMIC SECURE PATCH</div>
                  <pre className="text-green-200 whitespace-pre-wrap selection:bg-green-800 font-bold">
                    {activeIssue.fixedCode}
                  </pre>
                </div>
              </div>

              <div className="p-4 bg-amber-50 border-t-4 border-black flex items-center justify-between">
                <div className="text-xs font-semibold text-slate-700 max-w-[70%]">
                  <strong>Explanation:</strong> {activeIssue.explanation}
                </div>

                {fixedIssueIds.has(activeIssue.id) ? (
                  <button
                    id="btn-undo-active-issue"
                    onClick={() => handleUndo(activeIssue.id)}
                    className="px-4 py-2 bg-stone-300 hover:bg-stone-400 border-3 border-black text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Undo className="w-3.5 h-3.5" /> Revert Fix
                  </button>
                ) : (
                  <button
                    id="btn-fix-active-issue"
                    onClick={() => handleFix(activeIssue.id)}
                    className="px-5 py-3 bg-green-300 hover:bg-green-400 border-3 border-black text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4 stroke-[3.5]" /> Apply Fix
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="border-4 border-black p-12 bg-neutral-50 text-center font-mono text-sm text-gray-500 font-bold">
              Select an issue from the priority actions to examine its diff code block.
            </div>
          )}

          {fixedIssueIds.size === currentIssues.length && (
            <div className="border-4 border-black p-4 bg-green-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-pulse flex items-center gap-3">
              <CheckSquareIcon className="w-8 h-8 fill-transparent stroke-[3.5] flex-shrink-0" />
              <div>
                <h4 className="font-black uppercase text-sm">ALL PROBLEMS RESOLVED!</h4>
                <p className="text-xs font-semibold mt-0.5">Your repository now adheres to optimal production performance and security guidelines.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Simple Helper Checkbox Component to avoid Lucide react mismatch on different versions
function CheckSquareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}
