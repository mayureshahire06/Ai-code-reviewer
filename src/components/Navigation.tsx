import React, { useState } from "react";
import { Terminal, Shield, Bell, Menu, X, Code, Zap, BarChart2, ShieldAlert, Sliders, LogOut } from "lucide-react";
import { Session } from "../types";

interface NavigationProps {
  currentTab: string;
  setTab: (tab: string) => void;
  session: Session | null;
  onLogout: () => void;
}

export default function Navigation({ currentTab, setTab, session, onLogout }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart2 },
    { id: "playground", label: "Scanner Hub", icon: Code },
    { id: "security", label: "Security Insights", icon: ShieldAlert },
    { id: "rules", label: "Rules & Engines", icon: Sliders },
  ];

  return (
    <nav className="w-full bg-white border-b-8 border-black sticky top-0 z-50">
      {/* Top Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-300 border-4 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-black text-xl tracking-tighter">
            <Shield className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight uppercase flex items-center gap-1.5 leading-none">
              SHIELD_AI <span className="px-1.5 py-0.5 bg-black text-white text-[10px] font-mono rounded-none">V2.4</span>
            </span>
            <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider">Automated Code Reviewer</span>
          </div>
        </div>

        {/* Desktop Main Links */}
        {session && (
          <div className="hidden md:flex items-center gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className={`px-4 py-2 border-3 border-black text-sm font-black uppercase tracking-tight flex items-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? "bg-yellow-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] translate-x-[-1px] translate-y-[-1px]"
                      : "bg-white hover:bg-amber-50"
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2.5]" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        {/* User Info Bar & Core Systems Actions */}
        <div className="flex items-center gap-2">
          {session ? (
            <>
              {/* Notifications */}
              <div className="relative">
                <button
                  id="btn-notifications"
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="w-10 h-10 bg-emerald-300 hover:bg-emerald-400 border-3 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center transition-all cursor-pointer relative"
                >
                  <Bell className="w-5 h-5 stroke-[2.5]" />
                  <span className="absolute top-[-4px] right-[-4px] w-4 h-4 rounded-none bg-red-500 border-2 border-black text-[9px] font-bold text-white flex items-center justify-center">
                    !
                  </span>
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] z-50">
                    <div className="border-b-2 border-black pb-2 mb-2 flex justify-between items-center bg-yellow-100 p-2 border">
                      <span className="text-xs font-black uppercase font-mono">System Broadcasts</span>
                      <span className="text-[10px] bg-black text-white px-1.5 py-0.5 font-mono">LIVE</span>
                    </div>
                    <div className="space-y-3">
                      <div className="text-xs p-2 border-2 border-black bg-amber-50">
                        <p className="font-extrabold uppercase">CRITICAL ALERTER</p>
                        <p className="text-gray-600 mt-1 text-[11px] leading-snug">Vulnerability found in repo <strong>core-api-gateway</strong>. Insecure dynamic SQL queries detected.</p>
                      </div>
                      <div className="text-xs p-2 border-2 border-black bg-white">
                        <p className="font-extrabold uppercase text-green-700">SCAN COMPLETED</p>
                        <p className="text-gray-600 mt-1 text-[11px] leading-snug">Repo <strong>auth-service-v3</strong> returned clean score of 91%.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Wrapper */}
              <div className="hidden sm:flex items-center gap-2 border-3 border-black bg-amber-50 p-1.5 pr-3 relative">
                <img
                  src={session.user.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50"}
                  alt={session.user.name}
                  className="w-8 h-8 object-cover border-2 border-black flex-shrink-0"
                />
                <div className="text-left">
                  <div className="text-[11px] font-black line-clamp-1 leading-none flex items-center gap-1.5">
                    {session.user.name || "Developer"}
                    {session.user.isReal ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-black inline-block animate-pulse" title="Verified Secure Handshake" />
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-black inline-block" title="Simulated Connection Session" />
                    )}
                  </div>
                  <div className="text-[9px] font-mono text-gray-500 line-clamp-1 lowercase leading-none mt-0.5 flex items-center gap-1.5">
                    {session.user.email}
                    <span className={`px-1 py-0.2 text-[8px] font-bold uppercase tracking-tight leading-none border border-black ${
                      session.user.isReal ? 'bg-green-300 text-black' : 'bg-amber-200 text-black'
                    }`}>
                      {session.user.isReal ? "Verified" : "Simulated"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Logout Button */}
              <button
                id="btn-logout"
                onClick={onLogout}
                className="w-10 h-10 bg-red-200 hover:bg-red-300 border-3 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center transition-all cursor-pointer"
                title="Log Out Access Client"
              >
                <LogOut className="w-5 h-5 stroke-[2.5]" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-1 bg-red-100 border-3 border-black px-3 py-1 font-mono text-xs font-black uppercase text-red-700">
              <Zap className="w-4 h-4 fill-current animate-pulse text-red-500" />
              OFFLINE CLIENT
            </div>
          )}

          {/* Mobile menu trigger */}
          {session && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 bg-white border-3 border-black flex items-center justify-center cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Links Overlay */}
      {mobileOpen && session && (
        <div className="block md:hidden bg-yellow-50 border-t-4 border-black p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full text-left px-4 py-3 border-3 border-black text-sm font-black uppercase tracking-tight flex items-center gap-3 transition-all ${
                  isActive ? "bg-yellow-300 text-black" : "bg-white hover:bg-amber-100"
                }`}
              >
                <Icon className="w-5 h-5 stroke-[2.5]" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
