import React, { useState } from "react";
import { Sliders, HelpCircle, Code, Shield, Check, Zap, Server } from "lucide-react";

export default function RulesEngine() {
  const [level, setLevel] = useState(8);
  const [rules, setRules] = useState({
    sql: true,
    secrets: true,
    complexity: false,
    imports: true,
    unused: true
  });

  const ruleDescriptions: Record<string, string> = {
    sql: "Disallow all raw query string interpolations globally.",
    secrets: "Scan and block plaintext tokens, passwords, and server keys.",
    complexity: "Block functions nested deeper than 4 nodes or files > 1200 lines.",
    imports: "Deprecate legacy imports and require named ESM definitions.",
    unused: "Prune unused declarations, dead exports and void callbacks."
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="border-b-4 border-black pb-3">
        <h1 className="text-3xl font-black uppercase tracking-tight font-sans">Rules & Engines Settings</h1>
        <p className="text-gray-500 font-medium text-sm mt-1">
          Configure static analysis AST parsing parameters, regex rules, and pipeline blockers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Setup controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <Sliders className="w-4 h-4 stroke-[2.5]" /> STRICTNESS INTENSITY
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-stone-100 p-3 border-2 border-black">
                <span className="text-xs uppercase font-mono font-black font-semibold">Value Indicator</span>
                <span className="text-xl font-mono font-black text-red-600 bg-white px-2 py-0.5 border-2 border-black">{level} / 10</span>
              </div>

              <input
                id="input-rules-strictness"
                type="range"
                min="1"
                max="10"
                value={level}
                onChange={(e) => setLevel(parseInt(e.target.value))}
                className="w-full h-2.5 bg-gray-200 border-2 border-black rounded-none appearance-none cursor-pointer accent-red-500"
              />

              <div className="text-xs space-y-2 p-3 bg-red-50 border-2 border-red-400">
                {level >= 8 ? (
                  <>
                    <strong className="text-red-700 uppercase block font-black text-[11px]">☠️ CRITICAL BLOCK ENGINE ACTIVATED</strong>
                    <span className="text-slate-600 font-medium block">
                      Strictness level 8+ registers the analyzer as a deployment gate. Minor code formatting issues or deprecations will automatically trigger build failures in your GitHub Actions pipeline.
                    </span>
                  </>
                ) : (
                  <>
                    <strong className="text-amber-700 uppercase block font-black text-[11px]">⚠️ ADVISORY WARNING PASSIVE</strong>
                    <span className="text-slate-600 font-medium block">
                      Permits soft warnings in local branches. Great for rapid prototyping while keeping code alerts non-blocking.
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Individual AST Rules */}
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <Server className="w-4 h-4 stroke-[2.5]" /> INDIVIDUAL AST ASSERTS
            </h3>
            <div className="space-y-4">
              {Object.entries(rules).map(([ruleName, enabled]) => (
                <div key={ruleName} className="flex gap-3 items-start">
                  <input
                    id={`checkbox-rule-${ruleName}`}
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => setRules({ ...rules, [ruleName]: e.target.checked })}
                    className="w-5 h-5 border-2 border-black accent-black cursor-pointer bg-white mt-0.5"
                  />
                  <div>
                    <label htmlFor={`checkbox-rule-${ruleName}`} className="text-xs font-black uppercase tracking-tight select-none cursor-pointer block">
                      {ruleName.toUpperCase()} INJECTION RESTRICTIONS
                    </label>
                    <span className="text-[10px] text-gray-500 font-medium block leading-normal mt-0.5">
                      {ruleDescriptions[ruleName]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Demo editor rules rendering */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="font-extrabold text-xs uppercase tracking-wider flex items-center gap-2">
              <Code className="w-4 h-4" /> Live Rule AST Assertions Preview
            </h3>
            <span className="text-[10px] bg-red-400 text-black px-2 py-0.5 font-mono font-black uppercase border border-black">
              ACTIVE DEMO
            </span>
          </div>

          <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-stone-100 border-b-4 border-black p-3 font-mono text-xs font-black text-slate-800">
              Rule Scope: Rule-AST-SQL_INJECTION
            </div>

            <div className="p-4 bg-neutral-950 font-mono text-xs space-y-4 min-h-[220px]">
              <div className="border-l-4 border-red-500 bg-red-950/40 p-3 leading-relaxed">
                <div className="text-[10px] text-red-400 uppercase font-bold mb-1">AST VIOLATION (BLOCKED IN PIPELINE)</div>
                <pre className="text-red-200 line-through">
                  {"const query = `SELECT * FROM users WHERE id = ${userId}`;"}
                </pre>
              </div>

              <div className="text-center text-gray-500 font-bold uppercase py-1 text-[10px]">
                ✦ PREPARED AST TRANSLATION ✦
              </div>

              <div className="border-l-4 border-green-500 bg-green-950/40 p-3 leading-relaxed">
                <div className="text-[10px] text-green-400 uppercase font-bold mb-1">AST ASSERT SUCCESS (PASSING RULE)</div>
                <pre className="text-green-200 font-bold">
                  {"const query = 'SELECT * FROM users WHERE id = ?';\nconst values = [userId];"}
                </pre>
              </div>
            </div>

            <div className="p-3 bg-amber-50 border-t-2 border-black flex items-center justify-between font-mono text-[10px]">
              <span className="font-black text-amber-800 flex items-center gap-1.5 uppercase leading-none">
                <Zap className="w-3.5 h-3.5 fill-current" /> Engine Rule Matcher: Applied (100% Assurance)
              </span>
              <span className="text-gray-400 font-medium">Engine v2.4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
