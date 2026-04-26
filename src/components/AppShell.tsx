"use client";

import { useState, useCallback } from "react";
import type { Pet, Screen, NavTab } from "@/types";
import { INIT_PETS } from "@/lib/constants";
import { Toast } from "@/components/ui";

import ScreenLogin      from "@/components/screens/ScreenLogin";
import ScreenDashboard  from "@/components/screens/ScreenDashboard";
import ScreenPetDetail  from "@/components/screens/ScreenPetDetail";
import ScreenRegister   from "@/components/screens/ScreenRegister";
import ScreenScanner    from "@/components/screens/ScreenScanner";
import ScreenFoundPet   from "@/components/screens/ScreenFoundPet";

const NAV_ITEMS: { k: NavTab; ico: string; lbl: string }[] = [
  { k: "home",    ico: "🏠", lbl: "Inicio"   },
  { k: "pets",    ico: "🐾", lbl: "Mascotas" },
  { k: "scan",    ico: "◻",  lbl: "Escanear" },
  { k: "profile", ico: "👤", lbl: "Perfil"   },
];

export default function AppShell() {
  const [screen,  setScreen]  = useState<Screen>("login");
  const [navTab,  setNavTab]  = useState<NavTab>("home");
  const [pets,    setPets]    = useState<Pet[]>(INIT_PETS);
  const [selIdx,  setSelIdx]  = useState<number | null>(null);
  const [toast,   setToast]   = useState<string | null>(null);

  const toastCb = useCallback(() => setToast(null), []);

  // Update a single pet by index without mutating the rest
  const updatePet = useCallback((updated: Pet) => {
    setPets((prev) => prev.map((p, i) => (i === selIdx ? updated : p)));
  }, [selIdx]);

  const go      = (s: Screen) => setScreen(s);
  const goHome  = () => go("dashboard");

  const openPet = (i: number) => { setSelIdx(i); go("pet"); };

  const onScanFound = (id: string) => {
    const idx = pets.findIndex((p) => p.id === id);
    setSelIdx(idx >= 0 ? idx : 0);
    setToast("✓ Mascota encontrada");
    go("pet");
  };

  const onRegSave = () => {
    setToast("🐾 ¡Mascota registrada exitosamente!");
    goHome();
  };

  const selPet = selIdx !== null ? pets[selIdx] : null;
  const showDash = screen === "dashboard";

  return (
    <>
      {toast && <Toast msg={toast} onDone={toastCb} />}

      <div className="app-shell">

        {/* ── LOGIN ── */}
        {screen === "login" && (
          <ScreenLogin onLogin={() => go("dashboard")} />
        )}

        {/* ── DASHBOARD ── */}
        {showDash && (
          <>
            <div className="topbar">
              <div className="topbar-logo">🐾 Pet Friends</div>
              <button className="icon-btn">🔔</button>
            </div>

            <ScreenDashboard
              pets={pets}
              onPet={openPet}
              onAdd={() => go("register")}
              onScan={() => go("scanner")}
            />

            <div className="bottom-nav">
              {NAV_ITEMS.map((n) => (
                <button
                  key={n.k}
                  className={`nav-btn${navTab === n.k ? " on" : ""}`}
                  onClick={() => {
                    setNavTab(n.k);
                    if (n.k === "scan") { go("scanner"); return; }
                    goHome();
                  }}
                >
                  <span className="nav-ico">{n.ico}</span>
                  <span className="nav-lbl">{n.lbl}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── PET DETAIL ── */}
        {screen === "pet" && selPet && (
          <ScreenPetDetail
            pet={selPet}
            onUpdatePet={updatePet}
            onBack={goHome}
            onFoundView={() => go("found")}
          />
        )}

        {/* ── REGISTER ── */}
        {screen === "register" && (
          <ScreenRegister onBack={goHome} onSave={onRegSave} />
        )}

        {/* ── SCANNER ── */}
        {screen === "scanner" && (
          <ScreenScanner onBack={goHome} onFound={onScanFound} />
        )}

        {/* ── FOUND PET (public) ── */}
        {screen === "found" && (
          <div className="page">
            <ScreenFoundPet pet={selPet ?? INIT_PETS[0]} onBack={goHome} />
          </div>
        )}

      </div>
    </>
  );
}
