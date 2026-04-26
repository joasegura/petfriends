"use client";

import { useEffect, useState } from "react";
import type { Pet } from "@/types";

interface Props {
  pet: Pet;
  onBack: () => void;
}

export default function ScreenFoundPet({ pet, onBack }: Props) {
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setNotified(true), 900);
    return () => clearTimeout(t);
  }, []);

  const waUrl = `https://wa.me/${pet.tutor.phone}?text=Hola!%20Encontré%20a%20${encodeURIComponent(pet.name)}%20🐾`;

  return (
    <div className="found-wrap">
      {notified && (
        <div style={{ background: "var(--teal-pale)", border: "1px solid var(--teal-light)", borderRadius: 50, padding: "9px 18px", fontSize: 12, color: "var(--teal-dark)", fontWeight: 700, marginBottom: 22, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ animation: "spinR 2s linear infinite", display: "inline-block" }}>📡</span>
          Notificando al tutor...
        </div>
      )}

      <div style={{ width: "100%", maxWidth: 360 }} className="u0">
        {/* Header */}
        <div style={{ background: "var(--red)", color: "#fff", borderRadius: "var(--r-md) var(--r-md) 0 0", padding: "13px 18px", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🐾</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: ".5px", fontFamily: "'Nunito',sans-serif" }}>¿ME ENCONTRASTE?</div>
            <div style={{ fontSize: 11, opacity: 0.85 }}>Por favor contactá a mi tutor/a</div>
          </div>
        </div>

        {/* Card */}
        <div className="card" style={{ borderRadius: "0 0 var(--r-xl) var(--r-xl)", overflow: "hidden" }}>
          <div style={{ background: "linear-gradient(135deg,var(--teal-bg),var(--violet-bg))", padding: "26px 0 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 96, height: 96, borderRadius: "50%", background: "var(--surface)", border: "3px solid var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>
              {pet.photo}
            </div>
            <div className="nunito" style={{ fontSize: 32, fontWeight: 900, color: "var(--text)" }}>{pet.name}</div>
            <div style={{ fontSize: 14, color: "var(--text3)" }}>{pet.breed} · {pet.age}</div>
          </div>

          <div style={{ padding: "22px 20px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
            <a className="btn-wa" href={waUrl} target="_blank" rel="noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.522 5.848L.057 23.885l6.202-1.625A11.936 11.936 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.797 9.797 0 01-5.031-1.388l-.36-.214-3.732.979.995-3.63-.234-.373A9.79 9.79 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z" />
              </svg>
              Contactar al tutor por WhatsApp
            </a>
            <div style={{ fontSize: 12, color: "var(--text3)", textAlign: "center", lineHeight: 1.6 }}>
              Al tocar el botón se abrirá WhatsApp directamente.<br />
              <strong style={{ color: "var(--teal-dark)" }}>¡Muchas gracias por tu ayuda! 🐾</strong>
            </div>
          </div>
        </div>
      </div>

      <button onClick={onBack} style={{ marginTop: 22, background: "transparent", border: "1.5px solid var(--border-md)", borderRadius: 50, padding: "9px 22px", color: "var(--text3)", fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>
        ← Volver a la app
      </button>
    </div>
  );
}
