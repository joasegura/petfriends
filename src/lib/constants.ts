import type { Pet, TypeMeta } from "@/types";

export const TYPE_META: Record<string, TypeMeta> = {
  consulta:   { label: "Consulta",        icon: "🩺", pill: "pg", accent: "#2BBFA0", rgb: "43,191,160" },
  vacuna:     { label: "Vacuna",           icon: "💉", pill: "pb", accent: "#2563EB", rgb: "37,99,235"  },
  cirugia:    { label: "Cirugía",          icon: "⚕️", pill: "pr", accent: "#DC2626", rgb: "220,38,38"  },
  medicacion: { label: "Medicación",       icon: "💊", pill: "pa", accent: "#B45309", rgb: "180,83,9"   },
  analisis:   { label: "Análisis / Lab",   icon: "🔬", pill: "pp", accent: "#7C3AED", rgb: "124,58,237" },
  desparasit: { label: "Desparasitación",  icon: "🛡️", pill: "pt", accent: "#0D9488", rgb: "13,148,136" },
};

export const INIT_PETS: Pet[] = [
  {
    id: "PET-2025-00147",
    name: "Mango",
    photo: "🐶",
    breed: "Labrador Retriever",
    born: "2020-03-12",
    age: "5 años",
    sex: "Macho",
    weight: "28 kg",
    color: "Dorado",
    chip: "941000024187365",
    castrated: true,
    bloodType: "DEA 1.1+",
    allergies: "Ninguna",
    chronic: "Ninguna",
    lastVet: "Dr. Pérez · VetSur",
    tutor: { name: "María González", phone: "5491145237891" },
    records: [
      { id: 1, type: "consulta",   date: "15/02/2025", vet: "Dr. Pérez",  clinic: "VetSur",    notes: "Control anual. Peso estable.", weight: "28 kg", next: "15/08/2025" },
      { id: 2, type: "vacuna",     date: "15/02/2025", vet: "Dr. Pérez",  clinic: "VetSur",    notes: "Séxtuple refuerzo. Sin reacciones.", vaccine: "Séxtuple", batch: "LOT-2024-88A", next: "Feb 2026" },
      { id: 3, type: "analisis",   date: "10/12/2024", vet: "Dra. López", clinic: "CentroVet", notes: "Hemograma completo. Valores normales.", files: ["hemograma_dic24.pdf"] },
      { id: 4, type: "medicacion", date: "03/12/2024", vet: "Dra. López", clinic: "CentroVet", notes: "Otitis externa leve.", drug: "Otomax gotas", dose: "2 veces/día", duration: "7 días" },
      { id: 5, type: "cirugia",    date: "20/08/2023", vet: "Dr. Pérez",  clinic: "VetSur",    notes: "Castración sin complicaciones.", anesthesia: "General", duration: "45 min" },
      { id: 6, type: "desparasit", date: "01/01/2025", vet: "Dr. Pérez",  clinic: "VetSur",    notes: "Desparasitación interna y externa.", product: "Nexgard Spectra", next: "01/04/2025" },
    ],
  },
  {
    id: "PET-2025-00203",
    name: "Luna",
    photo: "🐱",
    breed: "Mestiza",
    born: "2022-06-05",
    age: "3 años",
    sex: "Hembra",
    weight: "4 kg",
    color: "Negro",
    chip: "941000031209874",
    castrated: true,
    bloodType: "A",
    allergies: "Polen",
    chronic: "Ninguna",
    lastVet: "Dra. López · CentroVet",
    tutor: { name: "María González", phone: "5491145237891" },
    records: [
      { id: 1, type: "vacuna",   date: "10/02/2025", vet: "Dra. López", clinic: "CentroVet", notes: "Triple felina anual.", vaccine: "Triple felina", batch: "LOT-2025-03F", next: "Feb 2026" },
      { id: 2, type: "consulta", date: "10/02/2025", vet: "Dra. López", clinic: "CentroVet", notes: "Control. Peso ideal.", weight: "4 kg", next: "Aug 2025" },
    ],
  },
];

export const CONFETTI_DOTS = [
  { x: 8,  y: 12, s: 8, c: "#B088D4", d: 0   },
  { x: 22, y: 5,  s: 6, c: "#2BBFA0", d: 0.4 },
  { x: 78, y: 8,  s: 7, c: "#C8A8E8", d: 0.8 },
  { x: 90, y: 15, s: 5, c: "#7DE8C8", d: 0.2 },
  { x: 5,  y: 75, s: 6, c: "#2BBFA0", d: 1.2 },
  { x: 92, y: 72, s: 8, c: "#B088D4", d: 0.6 },
  { x: 15, y: 88, s: 5, c: "#C8A8E8", d: 1.5 },
  { x: 85, y: 85, s: 6, c: "#7DE8C8", d: 0.9 },
  { x: 50, y: 3,  s: 5, c: "#9966BB", d: 0.3 },
  { x: 60, y: 92, s: 7, c: "#2BBFA0", d: 1.1 },
];

export const QR_PAT = [
  1,1,1,1,1,1,1,0,1,0,1,
  1,1,1,1,1,1,1,0,1,0,0,
  0,0,0,1,0,0,1,0,1,1,0,
  1,0,1,1,1,0,1,0,1,0,1,
  0,0,1,1,0,1,1,1,0,1,0,
  0,1,1,0,1,1,1,0,0,0,0,
  0,1,0,0,1,0,1,0,1,1,1,
  1,1,1,1,0,1,0,1,0,1,0,
  0,0,0,0,0,0,0,0,1,1,0,
  0,1,1,0,1,1,0,1,1,0,1,
  1,0,1,1,0,1,1,0,1,1,0,
];
