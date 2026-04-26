export interface MedicalRecord {
  id: number;
  type: "consulta" | "vacuna" | "cirugia" | "medicacion" | "analisis" | "desparasit";
  date: string;
  vet: string;
  clinic?: string;
  notes?: string;
  // consulta
  weight?: string;
  next?: string;
  // vacuna
  vaccine?: string;
  batch?: string;
  // medicacion
  drug?: string;
  dose?: string;
  duration?: string;
  // cirugia
  anesthesia?: string;
  // desparasit
  product?: string;
  // analisis
  files?: string[];
}

export interface Tutor {
  name: string;
  phone: string; // format: countrycode + number, e.g. "5491145237891"
}

export interface Pet {
  id: string;
  name: string;
  photo: string; // emoji for now
  breed: string;
  born: string;  // ISO date string
  age: string;
  sex: "Macho" | "Hembra";
  weight: string;
  color: string;
  chip: string;
  castrated: boolean;
  bloodType: string;
  allergies: string;
  chronic: string;
  lastVet: string;
  tutor: Tutor;
  records: MedicalRecord[];
}

export type Screen =
  | "login"
  | "dashboard"
  | "pet"
  | "register"
  | "scanner"
  | "found";

export type NavTab = "home" | "pets" | "scan" | "profile";

export type RecordType = MedicalRecord["type"];

export interface TypeMeta {
  label: string;
  icon: string;
  pill: string;
  accent: string;
  rgb: string;
}
