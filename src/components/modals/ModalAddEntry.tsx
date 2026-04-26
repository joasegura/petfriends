"use client";

import { useState } from "react";
import type { MedicalRecord, RecordType } from "@/types";
import { TYPE_META } from "@/lib/constants";

const rgba = (rgb: string, a = 0.12) => `rgba(${rgb},${a})`;

interface FormState {
  date: string; vet: string; clinic: string; notes: string;
  weight: string; next: string; vaccine: string; batch: string;
  drug: string; dose: string; duration: string;
  anesthesia: string; product: string;
}

const EMPTY: FormState = {
  date:"", vet:"", clinic:"", notes:"",
  weight:"", next:"", vaccine:"", batch:"",
  drug:"", dose:"", duration:"", anesthesia:"", product:"",
};

interface Props {
  onClose: () => void;
  onSave: (entry: MedicalRecord) => void;
}

export default function ModalAddEntry({ onClose, onSave }: Props) {
  const [type, setType] = useState<RecordType>("consulta");
  const [f, setF] = useState<FormState>(EMPTY);
  const upd = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const save = () => {
    if (!f.vet.trim()) { alert("El nombre del veterinario/a es obligatorio."); return; }
    onSave({
      ...f,
      type,
      id: Date.now(),
      date: f.date || new Date().toLocaleDateString("es-AR"),
    } as MedicalRecord);
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <div className="nunito" style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Nueva entrada</div>
        <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 18 }}>Registrá una intervención en el historial médico.</div>

        {/* Type picker */}
        <div className="lbl" style={{ marginBottom: 8 }}>Tipo</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 16 }}>
          {(Object.entries(TYPE_META) as [RecordType, typeof TYPE_META[string]][]).map(([k, m]) => (
            <button key={k} onClick={() => setType(k)} style={{
              background: type === k ? rgba(m.rgb, 0.15) : "var(--card-alt)",
              border: `1.5px solid ${type === k ? m.accent : "var(--border)"}`,
              borderRadius: "var(--r-sm)", padding: "10px 6px", cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif", transition: "all .18s",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            }}>
              <span style={{ fontSize: 22 }}>{m.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: type === k ? m.accent : "var(--text3)", lineHeight: 1.2, textAlign: "center" }}>{m.label}</span>
            </button>
          ))}
        </div>

        <div className="hr" />

        {/* Common fields */}
        <div className="row2">
          <div className="f-wrap"><label className="f-label">Fecha *</label><input className="inp" type="date" value={f.date} onChange={upd("date")} /></div>
          <div className="f-wrap"><label className="f-label">Veterinario/a *</label><input className="inp" placeholder="Dr. García" value={f.vet} onChange={upd("vet")} /></div>
        </div>
        <div className="f-wrap"><label className="f-label">Clínica</label><input className="inp" placeholder="Clínica Veterinaria..." value={f.clinic} onChange={upd("clinic")} /></div>

        {/* Type-specific */}
        {type === "consulta" && (
          <div className="row2">
            <div className="f-wrap"><label className="f-label">Peso</label><input className="inp" placeholder="28 kg" value={f.weight} onChange={upd("weight")} /></div>
            <div className="f-wrap"><label className="f-label">Próx. control</label><input className="inp" placeholder="dd/mm/aaaa" value={f.next} onChange={upd("next")} /></div>
          </div>
        )}
        {type === "vacuna" && (
          <>
            <div className="row2">
              <div className="f-wrap"><label className="f-label">Vacuna *</label><input className="inp" placeholder="Séxtuple" value={f.vaccine} onChange={upd("vaccine")} /></div>
              <div className="f-wrap"><label className="f-label">Lote</label><input className="inp" placeholder="LOT-XXX" value={f.batch} onChange={upd("batch")} /></div>
            </div>
            <div className="f-wrap"><label className="f-label">Próx. refuerzo</label><input className="inp" placeholder="Feb 2026" value={f.next} onChange={upd("next")} /></div>
          </>
        )}
        {type === "medicacion" && (
          <>
            <div className="f-wrap"><label className="f-label">Medicamento *</label><input className="inp" placeholder="Nombre del fármaco" value={f.drug} onChange={upd("drug")} /></div>
            <div className="row2">
              <div className="f-wrap"><label className="f-label">Dosis</label><input className="inp" placeholder="2 veces/día" value={f.dose} onChange={upd("dose")} /></div>
              <div className="f-wrap"><label className="f-label">Duración</label><input className="inp" placeholder="7 días" value={f.duration} onChange={upd("duration")} /></div>
            </div>
          </>
        )}
        {type === "cirugia" && (
          <div className="row2">
            <div className="f-wrap"><label className="f-label">Anestesia</label><input className="inp" placeholder="General / Local" value={f.anesthesia} onChange={upd("anesthesia")} /></div>
            <div className="f-wrap"><label className="f-label">Duración</label><input className="inp" placeholder="45 min" value={f.duration} onChange={upd("duration")} /></div>
          </div>
        )}
        {type === "desparasit" && (
          <div className="row2">
            <div className="f-wrap"><label className="f-label">Producto</label><input className="inp" placeholder="Nexgard Spectra" value={f.product} onChange={upd("product")} /></div>
            <div className="f-wrap"><label className="f-label">Próxima dosis</label><input className="inp" placeholder="dd/mm/aaaa" value={f.next} onChange={upd("next")} /></div>
          </div>
        )}

        <div className="f-wrap">
          <label className="f-label">Notas clínicas</label>
          <textarea className="inp" rows={3} placeholder="Observaciones, evolución, recomendaciones..." value={f.notes} onChange={upd("notes")} />
        </div>

        <div style={{ border: "1.5px dashed var(--border-md)", borderRadius: "var(--r-sm)", padding: 12, textAlign: "center", cursor: "pointer", marginBottom: 16, background: "var(--card-alt)", transition: "border-color .18s" }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--teal)")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border-md)")}>
          <div style={{ fontSize: 20 }}>📎</div>
          <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>Adjuntar PDF, análisis, radiografías</div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-g btn-sm" style={{ flex: "0 0 auto", width: "auto", padding: "12px 18px" }} onClick={onClose}>Cancelar</button>
          <button className="btn btn-p" style={{ flex: 1 }} onClick={save}>✓ Guardar</button>
        </div>
      </div>
    </div>
  );
}
