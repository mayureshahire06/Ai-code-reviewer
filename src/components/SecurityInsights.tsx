import React, { useState } from "react";
import { ShieldCheck, ShieldAlert, Zap, AlertTriangle, ArrowRight, Play } from "lucide-react";

interface SecurityInsightsProps {
  onScanRepo: (fileName: string, templateCode: string) => void;
}

const INSIGHTS_DB = [
  { filePath: "/src/auth/login.js", severity: "critical", issueType: "Security", detailed: "SQL injection vulnerability via raw query string assembly.", code: "const query = `SELECT * FROM users WHERE user = '${req.body.user}'`;" },
  { filePath: "/api/users/profile.py", severity: "critical", issueType: "Security", detailed: "Hardcoded client API authorization key exposed.", code: "API_SECRET = '8910a9f1a23e8f8101a9b8ff901b'" },
  { filePath: "/config/database.yml", severity: "high", issueType: "Security", detailed: "Hardcoded master DB password in source code configuration.", code: "password: 'super-production-db-key-99!'" },
  { filePath: "/utils/helpers.ts", severity: "medium", issueType: "Performance", detailed: "Inefficient matrix search with dynamic O(n^2) nested recursion.", code: "items.forEach(a => matrix.forEach(b => { if(a === b) match(a); }))" },
  { filePath: "/public/assets/main.css", severity: "low", issueType: "Style", detailed: "Dead structural stylesheet selectors detected.", code: ".deprecated-un-used-sidebar-class { width: 440px; margin-top: 12px; }" }
];

export default function SecurityInsights({ onScanRepo }: SecurityInsightsProps) {
  const [activeReport, setActiveReport] = useState<typeof INSIGHTS_DB[0] | null>(null);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="border-b-4 border-black pb-3">
        <h1 className="text-3xl font-black uppercase tracking-tight">Security Insights</h1>
        <p className="text-gray-500 font-medium text-sm mt-1">
          System-wide vulnerability analysis, risk ranking, and threat vector remediation tables.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Score Dial Card */}
        <div className="border-4 border-black bg-white p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          <span className="text-[10px] uppercase font-mono font-black text-gray-400">Threat Matrix Status</span>
          
          <div className="my-6 text-center">
            {/* Visual dial placeholder utilizing modern SVG styling */}
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-36 h-36 transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="#e2e8f0"
                  strokeWidth="12"
                  fill="transparent"
                  className="stroke-stone-200"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="#f87171"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={377}
                  strokeDashoffset={377 - (377 * 78) / 100}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-4xl font-mono font-black">78</span>
                <span className="text-xs font-bold block text-red-500 uppercase mt-0.5">High Risk</span>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-2 border-black p-3.5 text-xs">
            <h4 className="font-extrabold uppercase text-red-800 flex items-center gap-1.5 leading-none">
              <AlertTriangle className="w-4 h-4 text-red-600" /> SYSTEM STATUS DEGRADED
            </h4>
            <p className="text-slate-600 mt-2 leading-relaxed">
              Active critical SQL injections and plaintext database keys detected on active branches. Total of 12 critical alert flags raised.
            </p>
          </div>
        </div>

        {/* Affected Files Database Table Card */}
        <div className="lg:col-span-2 border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div className="p-4 border-b-4 border-black bg-yellow-100 flex items-center justify-between">
            <span className="text-xs font-black uppercase font-mono tracking-tight text-neutral-800">
              VULNERABILITY LEDGER
            </span>
            <span className="text-[10px] bg-black text-yellow-300 font-mono px-2 py-0.5 font-bold">
              SYS-LEDGER v1.0
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-stone-50 border-b-2 border-black">
                <tr>
                  <th className="p-3 font-black text-slate-800 border-r-2 border-black uppercase">File Path</th>
                  <th className="p-3 font-black text-slate-800 border-r-2 border-black uppercase text-center">Severity</th>
                  <th className="p-3 font-black text-slate-800 border-r-2 border-black uppercase">Type</th>
                  <th className="p-3 font-black text-slate-800 uppercase text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black">
                {INSIGHTS_DB.map((row) => (
                  <tr key={row.filePath} className="hover:bg-amber-50">
                    <td className="p-3 border-r-2 border-black font-semibold truncate max-w-[180px]">
                      {row.filePath}
                    </td>
                    <td className="p-3 border-r-2 border-black text-center">
                      <span className={`px-2 py-0.5 text-[10px] font-black border-2 border-black inline-block uppercase ${
                        row.severity === "critical"
                          ? "bg-red-400"
                          : row.severity === "high"
                          ? "bg-amber-400"
                          : row.severity === "medium"
                          ? "bg-indigo-300"
                          : "bg-stone-300"
                      }`}>
                        {row.severity}
                      </span>
                    </td>
                    <td className="p-3 border-r-2 border-black font-semibold text-neutral-700">
                      {row.issueType}
                    </td>
                    <td className="p-3 text-center">
                      <button
                        id={`btn-ledger-action-${row.filePath.replace(/\//g, '-').replace(/\./g, '-')}`}
                        onClick={() => setActiveReport(row)}
                        className="px-2 py-1 bg-black text-yellow-300 hover:text-white text-[10px] font-extrabold uppercase tracking-wide border-2 border-black hover:translate-y-[-1px] transition-all cursor-pointer"
                      >
                        Terminal Action
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t-2 border-black bg-stone-50 text-[10px] text-gray-400 font-medium font-mono">
            * Complete ledger auto-generated from continuous branch analysis hooks.
          </div>
        </div>
      </div>

      {activeReport && (
        <div className="border-4 border-black bg-neutral-900 p-6 shadow-[5px_5px_0px_0px_rgba(45,45,45,1)] relative text-white space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <span className="font-mono text-xs font-black text-red-400 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 animate-pulse" /> TARGET REPORT FILE: {activeReport.filePath}
            </span>
            <button
              onClick={() => setActiveReport(null)}
              className="text-gray-400 hover:text-white font-mono text-xs font-bold bg-neutral-800 p-1 cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="md:col-span-2 space-y-3">
              <p className="text-gray-300 font-medium">
                <strong>Description:</strong> {activeReport.detailed}
              </p>
              <div className="bg-neutral-950 p-4 border border-gray-800 text-yellow-300 whitespace-pre">
                <code>{activeReport.code}</code>
              </div>
            </div>

            <div className="bg-neutral-800 border-2 border-black p-4 flex flex-col justify-between">
              <span className="font-black text-[11px] uppercase text-gray-300 block mb-3">ACTION RUNNER</span>
              <p className="text-[11px] text-gray-400">
                Instantly stage this segment within the dynamic Gemini patch system to examine fixes.
              </p>
              <button
                id="btn-vuln-investigate"
                onClick={() => onScanRepo(activeReport.filePath.split("/").pop() || "vulnerable_file.js", activeReport.code)}
                className="mt-4 px-4 py-3 bg-yellow-300 text-black hover:bg-yellow-400 border-3 border-black font-black uppercase text-xs tracking-wider flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.4)] cursor-pointer"
              >
                Scan Segment <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
