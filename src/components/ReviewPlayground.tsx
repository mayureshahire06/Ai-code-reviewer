import React, { useState } from "react";
import { Play, Code, AlertTriangle, ShieldCheck, CheckCircle2, Sliders, FileText } from "lucide-react";
import { RunScanResponse } from "../types";

interface ReviewPlaygroundProps {
  onScanCompleted: (result: RunScanResponse, codeScanned: string, fileName: string) => void;
  prefilledCode?: string;
  prefilledFileName?: string;
}

const TEMPLATES = [
  {
    name: "Python API (SQL Injection)",
    fileName: "user_profile.py",
    language: "Python",
    code: `import os
import sqlite3
from flask import Flask, request, jsonify

app = Flask(__name__)
JWT_SECRET = 'temporary_hardcoded_key_val_9988'

@app.route('/api/users/profile')
def get_user_profile():
    # VERY insecure code for analysis and review!
    user_id = request.args.get('id')
    query = "SELECT * FROM users WHERE id = " + str(user_id)
    
    conn = sqlite3.connect('prod_database.db')
    cursor = conn.cursor()
    cursor.execute(query)
    user = cursor.fetchone()
    
    return jsonify(user)`
  },
  {
    name: "React (Sequential Fetch Loop)",
    fileName: "UserFeed.tsx",
    language: "TypeScript",
    code: `// React web client configuration v2
import React, { useEffect, useState } from 'react';

export const UserFeed = () => {
  const [items, setItems] = useState([]);
  
  useEffect(() => {
    async function loadData() {
      // Inefficient nested query implementation inside loops
      const res = await fetch('/api/items');
      const loaded = await res.json();
      
      for (const item of loaded) {
        const detailRes = await fetch(\`/api/detail/\${item.id}\`);
        item.details = await detailRes.json();
      }
      setItems(loaded);
    }
    loadData();
  }, []);

  return <div>{items.map(i => <p key={i.id}>{i.name}</p>)}</div>;
};`
  },
  {
    name: "Go (Secret exposure)",
    fileName: "auth_checker.go",
    language: "Go",
    code: `package main

import (
    "fmt"
    "net/http"
)

var SecretToken = "super-secret-key-123"

func authHandler(w http.ResponseWriter, r *http.Request) {
    var rawId = r.URL.Query().Get("id")
    fmt.Fprintf(w, "Authenticated user ID: %s", rawId)
}`
  },
  {
    name: "Clean / Secure Example",
    fileName: "secure_helper.ts",
    language: "TypeScript",
    code: `import crypto from "crypto";

export function generateCryptoSalt(): string {
  // Uses highly robust and secure CSPRNG random generation bytes
  const bytes = crypto.randomBytes(32);
  return bytes.toString("hex");
}

export function safeParseEmail(email: string): string | null {
  if (!email || !email.includes("@")) {
    return null;
  }
  return email.trim().toLowerCase();
}`
  }
];

export default function ReviewPlayground({ onScanCompleted, prefilledCode, prefilledFileName }: ReviewPlaygroundProps) {
  const [code, setCode] = useState(prefilledCode || TEMPLATES[0].code);
  const [fileName, setFileName] = useState(prefilledFileName || TEMPLATES[0].fileName);
  const [strictness, setStrictness] = useState<number>(6);
  const [engines, setEngines] = useState({
    security: true,
    performance: true,
    style: true,
  });
  const [scanning, setScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const applyTemplate = (tpl: typeof TEMPLATES[0]) => {
    setCode(tpl.code);
    setFileName(tpl.fileName);
    setErrorMsg(null);
  };

  const handleScan = async () => {
    setScanning(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          fileName,
          strictness,
          engines
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const rawResult = await response.json();
      onScanCompleted(rawResult, code, fileName);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Severe scanner system connection error. Please try compiling again.");
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b-4 border-black pb-3">
        <h1 className="text-3xl font-black uppercase tracking-tight">AI Scanner Hub</h1>
        <p className="text-gray-500 font-medium text-sm mt-1">
          Paste your custom backend or frontend script below. Configure rules, execution thresholds, and strictness engines powered by Gemini AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Editor Controls / Left Panels */}
        <div className="lg:col-span-1 space-y-6">
          {/* Presets List Card */}
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Code Presets
            </h3>
            <div className="space-y-2">
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.name}
                  id={`btn-template-${tpl.name.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => applyTemplate(tpl)}
                  className={`w-full text-left p-2.5 border-2 border-black text-xs font-mono font-bold transition-all truncate block cursor-pointer ${
                    fileName === tpl.fileName
                      ? "bg-yellow-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-black"
                      : "bg-white hover:bg-neutral-50"
                  }`}
                >
                  <span className="block opacity-60 text-[9px] uppercase font-bold mb-0.5">{tpl.language}</span>
                  {tpl.name}
                </button>
              ))}
            </div>
          </div>

          {/* Engine Parameters Card matching 4. Rules & Configuration */}
          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-extrabold text-xs uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <Sliders className="w-4 h-4" /> Active Engines
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-2.5 text-xs font-black uppercase tracking-tight cursor-pointer">
                <input
                  type="checkbox"
                  checked={engines.security}
                  onChange={(e) => setEngines({ ...engines, security: e.target.checked })}
                  className="w-4.5 h-4.5 border-2 border-black accent-black cursor-pointer bg-white"
                />
                Security Auditing
              </label>

              <label className="flex items-center gap-2.5 text-xs font-black uppercase tracking-tight cursor-pointer">
                <input
                  type="checkbox"
                  checked={engines.performance}
                  onChange={(e) => setEngines({ ...engines, performance: e.target.checked })}
                  className="w-4.5 h-4.5 border-2 border-black accent-black cursor-pointer bg-white"
                />
                Performance Profiler
              </label>

              <label className="flex items-center gap-2.5 text-xs font-black uppercase tracking-tight cursor-pointer">
                <input
                  type="checkbox"
                  checked={engines.style}
                  onChange={(e) => setEngines({ ...engines, style: e.target.checked })}
                  className="w-4.5 h-4.5 border-2 border-black accent-black cursor-pointer bg-white"
                />
                Style Enforcement
              </label>
            </div>

            <div className="border-t-2 border-black pt-4 space-y-3">
              <div className="flex justify-between items-center text-[11px] font-bold uppercase font-mono text-gray-500">
                <span>Strictness Level</span>
                <span className="text-black font-black font-sans">{strictness}/10</span>
              </div>
              <input
                id="input-strictness"
                type="range"
                min="1"
                max="10"
                value={strictness}
                onChange={(e) => setStrictness(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 border-2 border-black rounded-none appearance-none cursor-pointer accent-black"
              />
              <p className="text-[10px] text-gray-400 font-medium leading-normal bg-neutral-50 p-2 border-2 border-black">
                {strictness > 7 ? (
                  <span className="text-red-600 font-semibold uppercase">
                    ☣️ Warning: Level {strictness} blocks CI/CD pipelines on minor architectural deviations.
                  </span>
                ) : (
                  <span>Optimal validation coverage active. Best for development reviews.</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Big Code Editor Input Block */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between border-4 border-black bg-stone-100 p-3">
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              <input
                id="input-filename"
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="bg-white border-2 border-black px-2 py-0.5 font-mono text-xs font-bold w-44"
                placeholder="filename.ts"
              />
            </div>
            <span className="px-2 py-1 bg-black text-yellow-300 font-mono text-[10px] font-bold">MUTABLE SCRATCHPAD</span>
          </div>

          <div className="border-4 border-black bg-white rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
            <textarea
              id="code-editor-input"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
              className="w-full h-96 p-4 font-mono text-xs bg-neutral-900 text-white border-0 focus:outline-none leading-relaxed resize-none selection:bg-yellow-400 selection:text-black"
              placeholder="# Paste or type code here for full-stack review..."
            />
          </div>

          {errorMsg && (
            <div className="bg-red-100 border-4 border-black p-4 text-xs font-bold text-red-700 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              {errorMsg}
            </div>
          )}

          <div className="flex justify-end">
            <button
              id="btn-start-deep-scan"
              onClick={handleScan}
              disabled={scanning}
              className={`px-8 py-4 border-4 border-black text-lg font-black tracking-tight shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase flex items-center gap-3 cursor-pointer ${
                scanning ? "bg-stone-300 text-gray-500 cursor-not-allowed" : "bg-yellow-300 hover:bg-yellow-400"
              }`}
            >
              {scanning ? (
                <>
                  <span className="w-5 h-5 border-3 border-black border-t-transparent rounded-full animate-spin"></span>
                  SCANNING WITH GEMINI...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  START DEEP SCAN
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
