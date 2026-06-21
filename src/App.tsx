import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import AuthScreen from "./components/AuthScreen";
import Dashboard from "./components/Dashboard";
import ReviewPlayground from "./components/ReviewPlayground";
import IssuesViewer from "./components/IssuesViewer";
import SecurityInsights from "./components/SecurityInsights";
import RulesEngine from "./components/RulesEngine";
import { Repository, RecentScan, Session, RunScanResponse } from "./types";

export default function App() {
  const [session, setSession] = useState<Session | null>(() => {
    const saved = localStorage.getItem("shield_ai_session");
    return saved ? JSON.parse(saved) : null;
  });

  const [currentTab, setTab] = useState<string>("dashboard");
  const [prefilledCode, setPrefilledCode] = useState<string | undefined>(undefined);
  const [prefilledFileName, setPrefilledFileName] = useState<string | undefined>(undefined);

  // Active scan results
  const [activeResult, setActiveResult] = useState<{
    result: RunScanResponse;
    fileName: string;
    originalCode: string;
  } | null>(null);

  // Repositories initial state
  const [repos, setRepos] = useState<Repository[]>([
    { id: "core-api-gateway", name: "core-api-gateway", tech: "Python / Flask", health: 72, type: "backend", status: "degraded", issuesCount: 12 },
    { id: "web-client-v2", name: "web-client-v2", tech: "TypeScript / React", health: 98, type: "frontend", status: "clean", issuesCount: 2 },
    { id: "auth-service-v3", name: "auth-service-v3", tech: "Go", health: 91, type: "security", status: "clean", issuesCount: 4 },
  ]);

  // Recent scans table state
  const [recentScans, setRecentScans] = useState<RecentScan[]>([
    { id: "s-1", repoName: "core-api-gateway", status: "issues_found", issuesFound: 12, time: "12 mins ago" },
    { id: "s-2", repoName: "web-client-v2", status: "clean", issuesFound: 0, time: "42 mins ago" },
    { id: "s-3", repoName: "auth-service-v3", status: "clean", issuesFound: 1, time: "1 hour ago" },
  ]);

  const handleAuthSuccess = (user: Session["user"]) => {
    const newSession = { user };
    setSession(newSession);
    localStorage.setItem("shield_ai_session", JSON.stringify(newSession));
    setTab("dashboard");
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem("shield_ai_session");
  };

  // Trigger when selecting a repository to deep scan
  const handleSelectRepo = (repoName: string, prefillCode: string) => {
    setPrefilledCode(prefillCode);
    setPrefilledFileName(repoName + "/src/main");
    setTab("playground");
  };

  // Trigger scan complete from Playground
  const handleScanCompleted = (result: RunScanResponse, codeScanned: string, fileName: string) => {
    // Generate/ensure unique IDs for all issues to prevent key warnings or state synchronization conflicts
    const normalizedIssues = (result.issues || []).map((issue, idx) => ({
      ...issue,
      id: issue.id || `issue-${fileName.replace(/\//g, "-")}-${issue.line || idx}-${idx}-${Date.now()}`
    }));

    const normalizedResult: RunScanResponse = {
      ...result,
      issues: normalizedIssues
    };

    setActiveResult({
      result: normalizedResult,
      fileName,
      originalCode: codeScanned
    });

    // Dynamically update dashboard statistics to represent real-time updates!
    setRepos((prev) =>
      prev.map((r) => {
        if (fileName.includes(r.name) || r.name.includes(fileName.split("/")[0])) {
          return {
            ...r,
            health: normalizedResult.healthScore,
            issuesCount: normalizedResult.issues.length,
            status: normalizedResult.healthScore < 85 ? "degraded" : "clean"
          };
        }
        return r;
      })
    );

    // Push new scan index to history trace
    const newScan: RecentScan = {
      id: "scan-" + Date.now(),
      repoName: fileName,
      status: normalizedResult.issues.length > 0 ? "issues_found" : "clean",
      issuesFound: normalizedResult.issues.length,
      time: "Just now"
    };
    setRecentScans((prev) => [newScan, ...prev]);

    // Go to deep result screen automatically!
    setTab("results");
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-slate-900 selection:bg-yellow-300">
      <Navigation
        currentTab={currentTab}
        setTab={(tab) => {
          setTab(tab);
          if (tab !== "results") {
            // keep previous pre-populations if moving back consciously
          }
        }}
        session={session}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!session ? (
          <AuthScreen onAuthSuccess={handleAuthSuccess} />
        ) : (
          <div className="space-y-4">
            {currentTab === "dashboard" && (
              <Dashboard
                onSelectRepo={handleSelectRepo}
                repos={repos}
                recentScans={recentScans}
              />
            )}

            {currentTab === "playground" && (
              <ReviewPlayground
                onScanCompleted={handleScanCompleted}
                prefilledCode={prefilledCode}
                prefilledFileName={prefilledFileName}
              />
            )}

            {currentTab === "results" && activeResult && (
              <IssuesViewer
                result={activeResult.result}
                fileName={activeResult.fileName}
                onBack={() => {
                  setTab("playground");
                }}
              />
            )}

            {currentTab === "results" && !activeResult && (
              <div className="border-4 border-black p-12 bg-white text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <p className="font-mono text-sm font-bold text-gray-500">
                  No active scan run found. Go to Scanner Hub to start critical code analysis.
                </p>
                <button
                  onClick={() => setTab("playground")}
                  className="mt-4 px-4 py-2.5 bg-yellow-300 hover:bg-yellow-400 border-3 border-black font-black uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 cursor-pointer"
                >
                  Go to Scanner Hub
                </button>
              </div>
            )}

            {currentTab === "security" && (
              <SecurityInsights
                onScanRepo={(name, code) => {
                  setPrefilledFileName(name);
                  setPrefilledCode(code);
                  setTab("playground");
                }}
              />
            )}

            {currentTab === "rules" && <RulesEngine />}
          </div>
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center font-mono text-[10px] text-gray-400 font-semibold border-t-2 border-slate-200 mt-16 pb-16">
        SHIELD AI PLATFORM v2.4.0 • CRAFTED WITH EMERALD-VIBRANT ULTRA HIGH CONTRAST THEMING • 2026
      </footer>
    </div>
  );
}
