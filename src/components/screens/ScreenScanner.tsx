"use client";

import { useState } from "react";

interface Props {
  onBack: () => void;
  onFound: (id: string) => void;
}

export default function ScreenScanner({ onBack, onFound }: Props) {
  const [mode, setMode] = useState<"menu" | "scan">("menu");
  const [id,   setId]   = useState("");

  if (mode === "scan") return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", gap: 28, padding: 28, background: "var(--bg)" }}>
      <div style={{ alignSelf: "flex-start" }}>
        <button className="icon-btn" onClick={() => setMode("menu")}>←</button>
      </div>
      <div style={{ textAlign: "center" }}>
        <div className="nunito" style={{ fontSize: 23, fontWeight: 900, marginBottom: 6 }}>Apuntá la cámara al QR</div>
        <div style={{ fontSize: 13, color: "var(--text3)" }}>El código está en el collar o celular del tutor.</div>
      </div>
      <div className="scan-box" style={{ background: "rgba(43,191,160,.04)", border: "1px solid var(--border)", borderRadius: 18 }}>
        <div className="sc sc-tl" /><div className="sc sc-tr" />
        <div className="sc sc-bl" /><div className="sc sc-br" />
        <div className="scan-line" />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "var(--text3)" }}>
          Cámara simulada
        </div>
      </div>
      <button className="btn btn-p" style={{ width: "auto", padding: "13px 36px" }} onClick={() => onFound("PET-2025-00147")}>
        Simular escaneo exitoso
      </button>
    </div>
  );

  return (
    <>
      <div className="topbar">
        <button className="icon-btn" onClick={onBack}>←</button>
        <div className="topbar-title">Acceso Vet / Refugio</div>
        <div style={{ width: 38 }} />
      </div>

      <div className="page" style={{ padding: "20px 18px 36px" }}>
        <div className="u0">
          <div className="nunito" style={{ fontSize: 25, fontWeight: 900, marginBottom: 4 }}>Buscar mascota</div>
          <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 22, lineHeight: 1.6 }}>
            Accedé a la ficha completa escaneando el QR o ingresando el ID.
          </div>
        </div>

        <button className="card card-tap u1"
          onClick={() => setMode("scan")}
          style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 15px", width: "100%", textAlign: "left", marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--teal-bg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>◻</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Nunito',sans-serif" }}>Escanear código QR</div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>Usá la cámara del dispositivo</div>
          </div>
          <span style={{ color: "var(--text3)" }}>›</span>
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0" }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ fontSize: 12, color: "var(--text3)" }}>o ingresá el ID</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div className="u2">
          <div className="f-wrap">
            <label className="f-label">ID de mascota</label>
            <input className="inp" placeholder="PET-2025-00147" value={id} onChange={(e) => setId(e.target.value)} />
          </div>
          <button className="btn btn-p" onClick={() => onFound(id || "PET-2025-00147")}>Buscar mascota</button>
        </div>

        <div className="u3" style={{ marginTop: 20, background: "var(--violet-bg)", border: "1px solid var(--violet-pale)", borderRadius: "var(--r-sm)", padding: "12px 14px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--violet-dark)", marginBottom: 3 }}>ℹ️ Acceso profesional</div>
          <div style={{ fontSize: 12, color: "var(--text3)", lineHeight: 1.5 }}>
            Podés ver la ficha médica completa y agregar entradas al historial. El tutor recibirá una notificación.
          </div>
        </div>
      </div>
    </>
  );
}
