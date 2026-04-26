"use client";

import { PetFriendsLogo, ConfettiHero } from "@/components/ui";

interface Props {
  onLogin: () => void;
}

export default function ScreenLogin({ onLogin }: Props) {
  return (
    <div className="page">
      <ConfettiHero>
        <div className="logo-float" style={{ position: "relative", zIndex: 1 }}>
          <PetFriendsLogo size={200} />
        </div>
      </ConfettiHero>

      <div style={{ padding: "28px 22px 40px" }}>
        <div className="u0" style={{ marginBottom: 20 }}>
          <div className="nunito" style={{ fontSize: 24, fontWeight: 900, marginBottom: 4, color: "var(--text)" }}>
            ¡Bienvenido/a! 🐾
          </div>
          <div style={{ fontSize: 13, color: "var(--text3)" }}>Ingresá para gestionar tus mascotas.</div>
        </div>

        <div className="u1">
          <div className="f-wrap">
            <label className="f-label">Email</label>
            <input className="inp" type="email" placeholder="tu@email.com" defaultValue="maria@email.com" />
          </div>
          <div className="f-wrap">
            <label className="f-label">Contraseña</label>
            <input className="inp" type="password" placeholder="••••••••" defaultValue="12345678" />
          </div>
        </div>

        <div className="u2" style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
          <button className="btn btn-p" onClick={onLogin}>Ingresar</button>
          <button className="btn btn-v">Crear cuenta nueva</button>
        </div>

        <div className="u3" style={{ marginTop: 20, padding: "13px 15px", background: "var(--teal-bg)", borderRadius: "var(--r-sm)", border: "1px solid var(--teal-pale)" }}>
          <div style={{ fontSize: 12, color: "var(--teal-dark)", fontWeight: 700, marginBottom: 2 }}>
            ¿Sos veterinario/a o refugio?
          </div>
          <div style={{ fontSize: 12, color: "var(--text3)", lineHeight: 1.5 }}>
            Accedé sin cuenta: escaneá el QR o ingresá el ID de la mascota desde el inicio.
          </div>
        </div>
      </div>
    </div>
  );
}
