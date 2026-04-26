"use client";

import { useEffect } from "react";
import { QR_PAT, CONFETTI_DOTS } from "@/lib/constants";

// ── Toast ────────────────────────────────────────────────────────────────────
export function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);
  return <div className="toast">{msg}</div>;
}

// ── Info Row ─────────────────────────────────────────────────────────────────
export function IRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="info-row">
      <span style={{ fontSize: 13, color: "var(--text3)" }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", textAlign: "right", maxWidth: "60%" }}>
        {value}
      </span>
    </div>
  );
}

// ── QR Mock ──────────────────────────────────────────────────────────────────
export function QRMock() {
  return (
    <div className="qr">
      {QR_PAT.map((v, i) => (
        <div key={i} className="qc" style={{ background: v ? "#2BBFA0" : "#fff" }} />
      ))}
    </div>
  );
}

// ── Pet Friends SVG Logo ─────────────────────────────────────────────────────
export function PetFriendsLogo({ size = 200 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="92" fill="white" opacity="0.15" />
      <circle cx="100" cy="100" r="85" fill="white" opacity="0.95" />
      <circle cx="100" cy="100" r="82" stroke="#2BBFA0" strokeWidth="2.5" fill="none" strokeDasharray="4 3" />

      <circle cx="100" cy="108" r="48" fill="#C8F5EC" opacity="0.7" />
      <circle cx="100" cy="108" r="38" fill="#A8EDD8" opacity="0.5" />

      {/* Main pad */}
      <ellipse cx="100" cy="122" rx="28" ry="22" fill="#B088D4" />
      <ellipse cx="100" cy="122" rx="28" ry="22" fill="url(#padGrad)" />
      <ellipse cx="100" cy="122" rx="28" ry="22" stroke="#7B4FA0" strokeWidth="2.5" />
      <ellipse cx="95"  cy="116" rx="8"  ry="6"  fill="white" opacity="0.3" />

      {/* Toes */}
      {[
        { cx: 78,  cy: 100, hx: 74,  hy: 97  },
        { cx: 91,  cy: 92,  hx: 87,  hy: 89  },
        { cx: 109, cy: 92,  hx: 105, hy: 89  },
        { cx: 122, cy: 100, hx: 118, hy: 97  },
      ].map(({ cx, cy, hx, hy }, i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="11" ry="13" fill="#B088D4" stroke="#7B4FA0" strokeWidth="2" />
          <ellipse cx={cx} cy={cy} rx="11" ry="13" fill="url(#toeGrad)" />
          <ellipse cx={hx} cy={hy} rx="3"  ry="4"  fill="white" opacity="0.3" />
        </g>
      ))}

      <text x="100" y="78" textAnchor="middle" fontSize="10" fill="#2BBFA0">♥ ♥</text>

      {/* Laurel */}
      <ellipse cx="44" cy="148" rx="9" ry="5" fill="#2BBFA0" transform="rotate(-30 44 148)" />
      <ellipse cx="36" cy="155" rx="9" ry="5" fill="#2BBFA0" transform="rotate(-45 36 155)" />
      <ellipse cx="52" cy="140" rx="9" ry="5" fill="#2BBFA0" transform="rotate(-15 52 140)" />
      <ellipse cx="156" cy="148" rx="9" ry="5" fill="#2BBFA0" transform="rotate(30 156 148)" />
      <ellipse cx="164" cy="155" rx="9" ry="5" fill="#2BBFA0" transform="rotate(45 164 155)" />
      <ellipse cx="148" cy="140" rx="9" ry="5" fill="#2BBFA0" transform="rotate(15 148 140)" />

      {/* Sparkles */}
      {([[32,95],[168,95],[38,128],[162,128]] as [number,number][]).map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y-6} x2={x} y2={y+6} stroke="#2BBFA0" strokeWidth="1.5" />
          <line x1={x-6} y1={y} x2={x+6} y2={y} stroke="#2BBFA0" strokeWidth="1.5" />
          <line x1={x-4} y1={y-4} x2={x+4} y2={y+4} stroke="#2BBFA0" strokeWidth="1" />
          <line x1={x+4} y1={y-4} x2={x-4} y2={y+4} stroke="#2BBFA0" strokeWidth="1" />
        </g>
      ))}

      <path id="arcTop" d="M 25,100 A 75,75 0 0,1 175,100" fill="none" />
      <text fontFamily="'Nunito',sans-serif" fontWeight="900" fontSize="18" fill="#2BBFA0" letterSpacing="2">
        <textPath href="#arcTop" startOffset="9%">PET FRIENDS</textPath>
      </text>

      <path id="arcBot" d="M 30,108 A 70,70 0 0,0 170,108" fill="none" />
      <text fontFamily="'Nunito',sans-serif" fontWeight="800" fontSize="11" fill="#2BBFA0" letterSpacing="1">
        <textPath href="#arcBot" startOffset="8%">APP DE MASCOTAS</textPath>
      </text>

      <text x="100" y="186" textAnchor="middle" fontFamily="'Nunito',sans-serif" fontWeight="700" fontSize="8.5" fill="#9966BB" letterSpacing="1.5">
        CONECTANDO CORAZONES
      </text>

      <defs>
        <radialGradient id="padGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#C8A8E8" />
          <stop offset="100%" stopColor="#B088D4" />
        </radialGradient>
        <radialGradient id="toeGrad" cx="35%" cy="30%">
          <stop offset="0%" stopColor="#C8A8E8" />
          <stop offset="100%" stopColor="#B088D4" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// ── Confetti Hero ─────────────────────────────────────────────────────────────
export function ConfettiHero({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: "linear-gradient(160deg,#E0F7F2 0%,#F0F0FD 50%,#EDE0F7 100%)",
      padding: "52px 28px 40px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
      minHeight: 360,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      {CONFETTI_DOTS.map((d, i) => (
        <div
          key={i}
          className="confetti-dot"
          style={{
            left: `${d.x}%`, top: `${d.y}%`,
            width: d.s, height: d.s,
            background: d.c,
            animationDelay: `${d.d}s`,
            animationDuration: `${2.5 + i * 0.3}s`,
          }}
        />
      ))}
      {children}
    </div>
  );
}
