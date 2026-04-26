"use client";

import { useState } from "react";

interface Props {
  onBack: () => void;
  onSave: () => void;
}

export default function ScreenRegister({ onBack, onSave }: Props) {
  const [step, setStep] = useState(1);

  return (
    <>
      <div className="topbar">
        <button className="icon-btn" onClick={step === 1 ? onBack : () => setStep(1)}>←</button>
        <div className="topbar-title">Nueva mascota</div>
        <span style={{ fontSize: 12, color: "var(--text3)", fontWeight: 700 }}>{step}/2</span>
      </div>

      <div className="progress" style={{ margin: "12px 18px 0" }}>
        <div className="progress-fill" style={{ width: step === 1 ? "50%" : "100%" }} />
      </div>

      <div className="page" style={{ padding: "20px 18px 36px" }}>
        {step === 1 && (
          <div className="u0">
            <div className="nunito" style={{ fontSize: 23, fontWeight: 900, marginBottom: 4 }}>Datos del animal</div>
            <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 20 }}>Información básica de tu mascota.</div>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
              <div style={{ width: 84, height: 84, borderRadius: 18, background: "linear-gradient(135deg,var(--teal-pale),var(--violet-pale))", border: "2px dashed var(--teal-light)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, cursor: "pointer" }}>
                <span style={{ fontSize: 28 }}>📷</span>
                <span style={{ fontSize: 10, color: "var(--text3)", fontWeight: 700 }}>Foto</span>
              </div>
            </div>

            <div className="f-wrap"><label className="f-label">Nombre *</label><input className="inp" placeholder="Ej: Mango" /></div>
            <div className="row2">
              <div className="f-wrap"><label className="f-label">Especie *</label>
                <select className="inp"><option>Perro</option><option>Gato</option><option>Conejo</option><option>Otro</option></select>
              </div>
              <div className="f-wrap"><label className="f-label">Sexo</label>
                <select className="inp"><option>Macho</option><option>Hembra</option></select>
              </div>
            </div>
            <div className="f-wrap"><label className="f-label">Raza</label><input className="inp" placeholder="Ej: Labrador" /></div>
            <div className="row2">
              <div className="f-wrap"><label className="f-label">Fecha de nacimiento</label><input className="inp" type="date" /></div>
              <div className="f-wrap"><label className="f-label">Peso (kg)</label><input className="inp" type="number" placeholder="0.0" /></div>
            </div>
            <div className="f-wrap"><label className="f-label">Color / pelaje</label><input className="inp" placeholder="Ej: Dorado" /></div>
            <div className="f-wrap"><label className="f-label">Señas particulares</label><textarea className="inp" rows={2} placeholder="Manchas, cicatrices..." /></div>

            <button className="btn btn-p" onClick={() => setStep(2)}>Continuar →</button>
          </div>
        )}

        {step === 2 && (
          <div className="u0">
            <div className="nunito" style={{ fontSize: 23, fontWeight: 900, marginBottom: 4 }}>Datos adicionales</div>
            <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 20 }}>Información médica e identificación.</div>

            <div className="f-wrap"><label className="f-label">Microchip</label><input className="inp" placeholder="15 dígitos" /></div>
            <div className="row2">
              <div className="f-wrap"><label className="f-label">¿Castrado/a?</label>
                <select className="inp"><option>Sí</option><option>No</option></select>
              </div>
              <div className="f-wrap"><label className="f-label">Grupo sanguíneo</label><input className="inp" placeholder="DEA 1.1+" /></div>
            </div>
            <div className="f-wrap"><label className="f-label">Alergias conocidas</label><input className="inp" placeholder="Ninguna" /></div>
            <div className="f-wrap"><label className="f-label">Condiciones crónicas</label><input className="inp" placeholder="Ninguna" /></div>
            <div className="f-wrap"><label className="f-label">Veterinario/a habitual</label><input className="inp" placeholder="Dr. García · VetSur" /></div>

            <div className="hr" />
            <div className="nunito" style={{ fontSize: 18, fontWeight: 800, marginBottom: 14 }}>Tutor responsable</div>
            <div className="f-wrap"><label className="f-label">Nombre completo</label><input className="inp" defaultValue="María González" /></div>
            <div className="f-wrap"><label className="f-label">WhatsApp (cód. país + número)</label><input className="inp" placeholder="5491112345678" /></div>

            <button className="btn btn-p" onClick={onSave}>✓ Registrar mascota</button>
          </div>
        )}
      </div>
    </>
  );
}
