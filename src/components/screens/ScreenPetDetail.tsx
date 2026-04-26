"use client";

import { useState, useCallback } from "react";
import type { Pet, MedicalRecord } from "@/types";
import { TYPE_META } from "@/lib/constants";
import { Toast, IRow, QRMock } from "@/components/ui";
import ModalDetail from "@/components/modals/ModalDetail";
import ModalAddEntry from "@/components/modals/ModalAddEntry";

const rgba = (rgb: string, a = 0.12) => `rgba(${rgb},${a})`;

interface Props {
  pet: Pet;
  onUpdatePet: (updated: Pet) => void;
  onBack: () => void;
  onFoundView: () => void;
}

type Tab = "ficha" | "historial" | "qr";
const TABS: { k: Tab; l: string }[] = [
  { k: "ficha",    l: "🐾 Ficha"     },
  { k: "historial",l: "📋 Historial" },
  { k: "qr",       l: "◻ QR"        },
];

export default function ScreenPetDetail({ pet, onUpdatePet, onBack, onFoundView }: Props) {
  const [tab,    setTab]    = useState<Tab>("ficha");
  const [detail, setDetail] = useState<MedicalRecord | null>(null);
  const [adding, setAdding] = useState(false);
  const [toast,  setToast]  = useState<string | null>(null);

  const toastCb = useCallback(() => setToast(null), []);
  const addEntry = useCallback((entry: MedicalRecord) => {
    onUpdatePet({ ...pet, records: [entry, ...pet.records] });
    setAdding(false);
    setToast("✓ Entrada registrada en el historial");
  }, [pet, onUpdatePet]);

  const vacs      = pet.records.filter((r) => r.type === "vacuna");
  const desp      = pet.records.find((r) => r.type === "desparasit" && r.next);
  const nConsulta = pet.records.filter((r) => r.type === "consulta").length;

  return (
    <>
      {toast  && <Toast msg={toast} onDone={toastCb} />}
      {detail && <ModalDetail entry={detail} onClose={() => setDetail(null)} />}
      {adding && <ModalAddEntry onClose={() => setAdding(false)} onSave={addEntry} />}

      {/* Topbar */}
      <div className="topbar">
        <button className="icon-btn" onClick={onBack}>←</button>
        <div className="topbar-title">{pet.name}</div>
        <div style={{ width: 38 }} />
      </div>

      {/* Hero */}
      <div className="pet-hero">
        <div style={{ display: "flex", gap: 14, alignItems: "center", position: "relative", zIndex: 1 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "rgba(255,255,255,.25)", border: "2.5px solid rgba(255,255,255,.55)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, flexShrink: 0 }}>
            {pet.photo}
          </div>
          <div>
            <div className="nunito" style={{ fontSize: 28, fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>{pet.name}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.8)", marginTop: 3 }}>{pet.breed}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 7, flexWrap: "wrap" }}>
              {pet.castrated && <span style={{ background: "rgba(255,255,255,.22)", color: "#fff", padding: "3px 9px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>Castrado/a</span>}
              <span style={{ background: "rgba(255,255,255,.22)", color: "#fff", padding: "3px 9px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>✓ Activo</span>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 16, position: "relative", zIndex: 1 }}>
          {([["Edad", pet.age], ["Peso", pet.weight], ["Sexo", pet.sex]] as [string,string][]).map(([l, v]) => (
            <div key={l} style={{ background: "rgba(255,255,255,.16)", borderRadius: 10, padding: "9px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{v}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,.7)", marginTop: 2, textTransform: "uppercase", letterSpacing: ".6px" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", background: "var(--surface)", borderBottom: "1px solid var(--border)", flexShrink: 0 }}>
        {TABS.map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)} style={{
            flex: 1, padding: "12px 4px", background: "transparent", border: "none",
            borderBottom: `2.5px solid ${tab === t.k ? "var(--teal)" : "transparent"}`,
            color: tab === t.k ? "var(--teal)" : "var(--text3)",
            fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600,
            cursor: "pointer", transition: "all .18s",
          }}>{t.l}</button>
        ))}
      </div>

      <div className="page" style={{ padding: "18px 18px 36px" }}>

        {/* ── FICHA ── */}
        {tab === "ficha" && (
          <div className="fi">
            <div className="lbl">Datos básicos</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
              {([
                ["Especie", pet.photo === "🐶" ? "Perro" : "Gato"],
                ["Raza", pet.breed], ["Nacimiento", pet.born],
                ["Color", pet.color], ["Microchip", pet.chip],
              ] as [string,string][]).map(([l, v]) => <IRow key={l} label={l} value={v} />)}
            </div>

            <div className="lbl">Datos clínicos</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
              {([
                ["Grupo sanguíneo", pet.bloodType], ["Alergias", pet.allergies],
                ["Cond. crónicas", pet.chronic],    ["Vet. habitual", pet.lastVet],
                ["Castrado/a", pet.castrated ? "Sí" : "No"],
              ] as [string,string][]).map(([l, v]) => <IRow key={l} label={l} value={v} />)}
            </div>

            <div className="lbl">Tutor responsable</div>
            <div className="card" style={{ padding: "13px 15px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "var(--violet-pale)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>👤</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{pet.tutor.name}</div>
                <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 1 }}>+{pet.tutor.phone}</div>
              </div>
              <span className="pill pg">Principal</span>
            </div>
          </div>
        )}

        {/* ── HISTORIAL ── */}
        {tab === "historial" && (
          <div className="fi">
            {desp && (
              <div style={{ background: "var(--amber-pale)", border: "1px solid #FDE68A", borderRadius: "var(--r-sm)", padding: "11px 13px", display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 18 }}>⚠️</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--amber)" }}>Próxima desparasitación</div>
                  <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 1 }}>Vence: {desp.next}</div>
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {([["Entradas", pet.records.length, "📋"], ["Vacunas", vacs.length, "💉"], ["Consultas", nConsulta, "🩺"]] as [string, number, string][]).map(([l, v, ic]) => (
                <div key={l} className="chip">
                  <span style={{ fontSize: 18, display: "block", marginBottom: 4 }}>{ic}</span>
                  <span className="chip-v">{v}</span>
                  <span className="chip-l">{l}</span>
                </div>
              ))}
            </div>

            <button className="btn btn-p" style={{ marginBottom: 16 }} onClick={() => setAdding(true)}>
              + Agregar entrada al historial
            </button>

            <div className="lbl" style={{ marginBottom: 10 }}>Historial completo</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {pet.records.map((r, i) => {
                const m = TYPE_META[r.type];
                return (
                  <button key={r.id} className="card card-tap"
                    onClick={() => setDetail(r)}
                    style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 14px", width: "100%", textAlign: "left", borderLeft: `3px solid ${m.accent}`, animation: `fadeUp .28s ${i * 0.04}s both` }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: rgba(m.rgb), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, flexShrink: 0 }}>{m.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 6, alignItems: "flex-start" }}>
                        <span style={{ fontWeight: 700, fontSize: 14, fontFamily: "'Nunito',sans-serif" }}>{m.label}</span>
                        <span style={{ fontSize: 11, color: "var(--text3)", flexShrink: 0 }}>{r.date}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {r.vet}{r.clinic ? ` · ${r.clinic}` : ""}
                      </div>
                      <div style={{ display: "flex", gap: 5, marginTop: 6, flexWrap: "wrap" }}>
                        {r.type === "vacuna"     && r.vaccine && <span className="pill pb">{r.vaccine}</span>}
                        {r.type === "medicacion" && r.drug    && <span className="pill pa">{r.drug}</span>}
                        {r.type === "desparasit" && r.product && <span className="pill pt">{r.product}</span>}
                        {r.next && <span className="pill pz">↻ {r.next}</span>}
                        {r.files && r.files.length > 0 && <span className="pill pp">📎 {r.files.length}</span>}
                      </div>
                      {r.notes && (
                        <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 6, lineHeight: 1.5, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                          {r.notes}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── QR ── */}
        {tab === "qr" && (
          <div className="fi" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: "100%" }}>
              <QRMock />
              <div style={{ fontFamily: "monospace", fontSize: 11, color: "var(--text3)", letterSpacing: 3 }}>{pet.id}</div>
              <div style={{ fontSize: 13, color: "var(--text3)", textAlign: "center", lineHeight: 1.6, maxWidth: 240 }}>
                Este QR identifica a <strong style={{ color: "var(--text)" }}>{pet.name}</strong> al instante.<br />
                Pegalo en el collar o guardalo en el celular.
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, width: "100%" }}>
              <button className="btn btn-s btn-sm" style={{ flex: 1 }}>🖨 Imprimir</button>
              <button className="btn btn-s btn-sm" style={{ flex: 1 }}>⬇ Descargar</button>
            </div>
            <button className="btn btn-p" style={{ width: "100%" }} onClick={onFoundView}>
              👁 Vista pública &ldquo;Encontré esta mascota&rdquo;
            </button>
            <div style={{ background: "var(--teal-bg)", border: "1px solid var(--teal-pale)", borderRadius: "var(--r-sm)", padding: "12px 14px", width: "100%" }}>
              <div style={{ fontSize: 12, color: "var(--teal-dark)", fontWeight: 700, marginBottom: 3 }}>🔔 Notificaciones activas</div>
              <div style={{ fontSize: 12, color: "var(--text3)", lineHeight: 1.5 }}>
                Cuando alguien escanee este QR recibirás una notificación con la ubicación aproximada.
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
