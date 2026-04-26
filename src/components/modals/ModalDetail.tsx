"use client";

import type { MedicalRecord, RecordType } from "@/types";
import { TYPE_META } from "@/lib/constants";
import { IRow } from "@/components/ui";

const rgba = (rgb: string, a = 0.12) => `rgba(${rgb},${a})`;

interface Props {
  entry: MedicalRecord;
  onClose: () => void;
}

export default function ModalDetail({ entry, onClose }: Props) {
  const m = TYPE_META[entry.type];

  const extrasByType: Record<RecordType, [string, string | undefined][]> = {
    vacuna:     [["Vacuna", entry.vaccine], ["Lote", entry.batch], ["Próx. refuerzo", entry.next]],
    medicacion: [["Medicamento", entry.drug], ["Dosis", entry.dose], ["Duración", entry.duration]],
    cirugia:    [["Anestesia", entry.anesthesia], ["Duración", entry.duration]],
    desparasit: [["Producto", entry.product], ["Próxima", entry.next]],
    consulta:   [["Peso", entry.weight], ["Próx. control", entry.next]],
    analisis:   [],
  };
  const extras = extrasByType[entry.type];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />

        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <div style={{ width: 50, height: 50, borderRadius: 13, background: rgba(m.rgb), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
            {m.icon}
          </div>
          <div>
            <div className="nunito" style={{ fontSize: 20, fontWeight: 800 }}>{m.label}</div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>
              {entry.date}{entry.clinic ? ` · ${entry.clinic}` : ""}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
          <IRow label="Veterinario/a" value={entry.vet} />
          {extras.filter(([, v]) => v).map(([l, v]) => (
            <IRow key={l} label={l} value={v!} />
          ))}
        </div>

        {entry.notes && (
          <div className="card" style={{ padding: "13px 15px", marginBottom: 14 }}>
            <div className="lbl" style={{ marginBottom: 6 }}>Notas clínicas</div>
            <div style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text2)" }}>{entry.notes}</div>
          </div>
        )}

        {entry.files && entry.files.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div className="lbl" style={{ marginBottom: 8 }}>Archivos adjuntos</div>
            {entry.files.map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 13px", background: "var(--card-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", marginBottom: 6 }}>
                <span>📄</span>
                <span style={{ flex: 1, fontSize: 13, color: "var(--text2)" }}>{f}</span>
                <span style={{ fontSize: 12, color: "var(--teal)", fontWeight: 600, cursor: "pointer" }}>Ver →</span>
              </div>
            ))}
          </div>
        )}

        <button className="btn btn-s" onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
}
