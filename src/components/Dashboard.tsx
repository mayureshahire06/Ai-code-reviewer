import React, { useState, useEffect } from "react";
import { ShieldAlert, CheckCircle, Code, Shield, Terminal, ArrowRight, Activity, CloudLightning } from "lucide-react";
import { Repository, RecentScan } from "../types";

interface DashboardProps {
  onSelectRepo: (repoName: string, prefillCode: string) => void;
  repos: Repository[];
  recentScans: RecentScan[];
}

export default function Dashboard({ onSelectRepo, repos, recentScans }: DashboardProps) {
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM_INIT] Monitoring pipeline online...",
    "[WEBHOOK] Hook established for repository 'web-client-v2'",
    "[SCAN] Finished auditing commit df7b32 in 'auth-service-v3' (91%)",
  ]);

  // Push random audit signals to simulate real-time synchronization perfectly!
  useEffect(() => {
    const logPool = [
      "[REALTIME] Connected to GitHub Webhook Service...",
      "[HEALTH_CHECK] Core API Gateway status degraded (Score: 72%)",
      "[MONITOR] Style rules parsed correctly by config engine",
      "[SCANPORT] Scanning payment-processor... 12% analyzed",
      "[INTEGRITY] Validating Secure TLS certification links...",
    ];

    const interval = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      const formatted = `[${new Date().toLocaleTimeString()}] ${randomLog}`;
      setLogs((prev) => [formatted, ...prev.slice(0, 5)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const totalCritical = 12;
  const totalHigh = 4;
  const totalSuggestions = 38;

  // Code snippets to trigger when selecting repo cards
  const snippets: Record<string, string> = {
    "core-api-gateway": `import os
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
    
    return jsonify(user)`,
    "web-client-v2": `// React web client configuration v2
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
};`,
    "auth-service-v3": `package main

import (
    "fmt"
    "net/http"
)

var SecretToken = "super-secret-key-123"

func authHandler(w http.ResponseWriter, r *http.Request) {
    var rawId = r.URL.Query().Get("id")
    fmt.Fprintf(w, "Authenticated user ID: %s", rawId)
}`
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Neo-brutalist System Status Banner Row */}
      <div className="border-4 border-black bg-black p-6 text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] text-gray-800 opacity-60 pointer-events-none select-none">
          <CloudLightning className="w-40 h-40 stroke-[4]" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 bg-green-400 rounded-none animate-ping"></span>
              <span className="px-2.5 py-0.5 bg-yellow-400 text-black text-xs font-mono font-black uppercase">
                SYSTEM HEALTH: OPTIMAL
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight uppercase">Command Center</h1>
            <p className="text-gray-300 font-medium text-sm max-w-xl">
              Shield AI is continuously active. Automated reviews check incoming webhooks against production strictness guidelines and security schemas.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="border-2 border-yellow-300 bg-neutral-900 px-4 py-3 text-center">
              <div className="text-3xl font-black text-yellow-300 font-mono">99.8%</div>
              <div className="text-[10px] uppercase font-mono tracking-wider font-bold text-gray-400 mt-1">30-Day Uptime</div>
            </div>
            <div className="border-2 border-emerald-400 bg-neutral-900 px-4 py-3 text-center">
              <div className="text-3xl font-black text-emerald-400 font-mono">0.02s</div>
              <div className="text-[10px] uppercase font-mono tracking-wider font-bold text-gray-400 mt-1">Avg AI Speed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Quick-Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border-4 border-black bg-red-400 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-black">
          <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
            <span className="text-xs uppercase font-mono font-black font-semibold">Critical Vulnerabilities</span>
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="text-4xl font-mono font-black">{totalCritical}</div>
          <p className="text-xs font-semibold uppercase mt-2">Active injection bugs detected</p>
        </div>

        <div className="border-4 border-black bg-amber-400 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-black">
          <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
            <span className="text-xs uppercase font-mono font-black font-semibold">Security Findings</span>
            <Shield className="w-5 h-5" />
          </div>
          <div className="text-4xl font-mono font-black">{totalHigh}</div>
          <p className="text-xs font-semibold uppercase mt-2">High risk secret exposures</p>
        </div>

        <div className="border-4 border-black bg-sky-400 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-black">
          <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
            <span className="text-xs uppercase font-mono font-black font-semibold">Optimizations Suggs</span>
            <CheckCircle className="w-5 h-5" />
          </div>
          <div className="text-4xl font-mono font-black">{totalSuggestions}</div>
          <p className="text-xs font-semibold uppercase mt-2">Suggested efficiency patches</p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Active Repositories */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b-4 border-black pb-3">
            <h2 className="text-2xl font-black uppercase tracking-tight">Active Repositories</h2>
            <span className="text-xs font-mono font-bold bg-black text-white px-2 py-1">3 Connected</span>
          </div>

          <div className="space-y-4">
            {repos.map((repo) => {
              const isDegraded = repo.health < 80;
              return (
                <div
                  key={repo.id}
                  id={`repo-card-${repo.id}`}
                  className="bg-white border-4 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2 py-0.5 font-mono text-[10px] font-black uppercase border-2 border-black ${
                        isDegraded ? "bg-red-400" : "bg-emerald-400"
                      }`}>
                        {repo.type}
                      </span>
                      <strong className="text-lg font-black tracking-tight font-mono">{repo.name}</strong>
                    </div>
                    <div className="text-xs text-gray-500 font-mono font-medium">
                      Language Stack: <span className="text-slate-900 font-bold">{repo.tech}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* Health Indicator Display matching requested design */}
                    <div className="text-right">
                      <div className="text-[10px] uppercase font-mono font-bold text-gray-400">Health Rating</div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-16 bg-gray-200 border-2 border-black h-3.5 flex overflow-hidden">
                          <div
                            className={`h-full ${repo.health > 90 ? "bg-emerald-400" : "bg-red-400"}`}
                            style={{ width: `${repo.health}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-mono font-black">{repo.health}%</span>
                      </div>
                    </div>

                    <button
                      id={`btn-deep-scan-${repo.name}`}
                      onClick={() => onSelectRepo(repo.name, snippets[repo.name] || "")}
                      className="px-4 py-2.5 bg-yellow-300 hover:bg-yellow-400 border-3 border-black font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      Deep Scan <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Recent Scans & Live Activity */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b-4 border-black pb-3">
            <h2 className="text-2xl font-black uppercase tracking-tight">System Logs</h2>
            <Terminal className="w-5 h-5 stroke-[2.5]" />
          </div>

          <div className="border-4 border-black bg-neutral-950 p-4 font-mono text-xs text-green-400 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 h-56 overflow-y-auto">
            <div className="flex items-center gap-2 text-white border-b border-gray-800 pb-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Live Synchronization Stream
            </div>
            {logs.map((log, index) => (
              <div key={index} className="leading-relaxed whitespace-pre-wrap truncate">
                {log}
              </div>
            ))}
          </div>

          <div className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <Activity className="w-4 h-4 stroke-[2.5]" /> Recent Scan Runs
            </h3>
            <div className="space-y-3 font-mono text-xs">
              {recentScans.map((scan) => (
                <div key={scan.id} className="border-b border-gray-100 last:border-0 pb-2 last:pb-0 flex items-center justify-between">
                  <div>
                    <div className="font-black truncate max-w-[140px]">{scan.repoName}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{scan.time}</div>
                  </div>
                  <div className="text-right">
                    <span className={`px-1.5 py-0.5 text-[9px] font-black border uppercase ${
                      scan.status === "clean" ? "bg-green-100 text-green-800 border-green-400" : "bg-red-100 text-red-800 border-red-400"
                    }`}>
                      {scan.status === "clean" ? "PASS" : `${scan.issuesFound} BUGS`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
