"use client";

import type { Pet } from "@/types";

interface Props {
  pets: Pet[];
  onPet: (index: number) => void;
  onAdd: () => void;
  onScan: () => void;
}

export default function ScreenDashboard({ pets, onPet, onAdd, onScan }: Props) {
  return (
    <div className="page" style={{ padding: "0 18px 24px" }}>
      <div className="u0" style={{ paddingTop: 20, marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 2 }}>Hola,</div>
        <div className="nunito" style={{ fontSize: 25, fontWeight: 900 }}>María González 👋</div>
      </div>

      {/* Quick actions */}
      <div className="u1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        {[
          { ico: "➕", title: "Nueva mascota", sub: "Registrar animal", bg: "var(--teal-bg)",   brd: "var(--teal)",   fn: onAdd  },
          { ico: "◻",  title: "Escanear QR",   sub: "Vet / Refugio",   bg: "var(--violet-bg)", brd: "var(--violet)", fn: onScan },
        ].map((a) => (
          <button key={a.title} onClick={a.fn} style={{
            background: a.bg, border: `1.5px solid ${a.brd}30`,
            borderRadius: "var(--r-md)", padding: "16px 14px",
            cursor: "pointer", textAlign: "left", transition: "all .18s",
            display: "flex", flexDirection: "column", gap: 0,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = a.brd; e.currentTarget.style.boxShadow = "var(--sh-md)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${a.brd}30`; e.currentTarget.style.boxShadow = "none"; }}>
            <span style={{ fontSize: 26, marginBottom: 8 }}>{a.ico}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", display: "block", fontFamily: "'Nunito',sans-serif" }}>{a.title}</span>
            <span style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{a.sub}</span>
          </button>
        ))}
      </div>

      {/* Pet list */}
      <div className="lbl u2">Mis mascotas</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {pets.map((p, i) => {
          const vacs = p.records.filter((r) => r.type === "vacuna").length;
          const desp = p.records.find((r) => r.type === "desparasit" && r.next);
          return (
            <button key={p.id} className="card card-tap"
              onClick={() => onPet(i)}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 15px", width: "100%", textAlign: "left", animation: `fadeUp .32s ${i * 0.07}s both` }}>
              <div style={{ width: 54, height: 54, borderRadius: 14, background: "linear-gradient(135deg,var(--teal-pale),var(--violet-pale))", border: "2px solid var(--teal-light)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
                {p.photo}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="nunito" style={{ fontSize: 17, fontWeight: 800 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 1 }}>{p.breed} · {p.age}</div>
                <div style={{ display: "flex", gap: 5, marginTop: 6, flexWrap: "wrap" }}>
                  {vacs > 0 && <span className="pill pg">✓ {vacs} vacuna{vacs > 1 ? "s" : ""}</span>}
                  {desp     && <span className="pill pa">↻ Desparasit.</span>}
                  {p.castrated && <span className="pill pz">Castrado/a</span>}
                </div>
              </div>
              <span style={{ color: "var(--text3)", fontSize: 18, flexShrink: 0 }}>›</span>
            </button>
          );
        })}
      </div>

      {/* Activity */}
      <div className="u3" style={{ marginTop: 24 }}>
        <div className="lbl" style={{ marginBottom: 10 }}>Actividad reciente</div>
        <div className="card" style={{ padding: "13px 15px" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--violet-pale)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>
              📍
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>QR de Mango escaneado</div>
              <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2, lineHeight: 1.5 }}>Alguien escaneó el QR · Buenos Aires · hace 2h</div>
              <div style={{ marginTop: 7 }}><span className="pill pv" style={{ cursor: "pointer" }}>Ver ubicación →</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
