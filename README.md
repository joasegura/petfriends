# 🐾 Pet Friends — App de Mascotas

MVP desarrollado con **Next.js 14** (App Router) + TypeScript.

---

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx          # Root layout (metadata, imports globals.css)
│   ├── page.tsx            # Entry point → monta AppShell
│   └── globals.css         # Todos los estilos globales + design tokens
│
├── types/
│   └── index.ts            # Tipos TypeScript: Pet, MedicalRecord, Screen, etc.
│
├── lib/
│   └── constants.ts        # TYPE_META, INIT_PETS (mock data), QR_PAT, CONFETTI_DOTS
│
└── components/
    ├── AppShell.tsx         # 🧠 Root client component — navegación y estado global
    │
    ├── ui/
    │   └── index.tsx        # Toast, IRow, QRMock, PetFriendsLogo, ConfettiHero
    │
    ├── modals/
    │   ├── ModalDetail.tsx  # Modal: detalle de entrada médica
    │   └── ModalAddEntry.tsx# Modal: agregar nueva entrada al historial
    │
    └── screens/
        ├── ScreenLogin.tsx      # Login con logo SVG y confetti
        ├── ScreenDashboard.tsx  # Dashboard: lista de mascotas + acciones rápidas
        ├── ScreenPetDetail.tsx  # Ficha, Historial y QR tabs
        ├── ScreenRegister.tsx   # Alta de mascota (2 pasos)
        ├── ScreenScanner.tsx    # Acceso veterinario/refugio por QR o ID
        └── ScreenFoundPet.tsx   # Vista pública al escanear QR del collar
```

---

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:3000
```

---

## Paleta de colores (extraída del logo)

| Token           | Valor     | Uso                              |
|-----------------|-----------|----------------------------------|
| `--teal`        | `#2BBFA0` | Color principal, botones, tabs   |
| `--teal-dark`   | `#1D8A72` | Hover de botones, hero mascota   |
| `--violet`      | `#B088D4` | Botón secundario, avatares       |
| `--violet-dark` | `#7B4FA0` | Contorno patita del logo         |
| `--lavender`    | `#C8A8E8` | Fondos suaves, gradientes        |
| `--violet-mid`  | `#9966BB` | Subtítulo "Conectando Corazones" |

---

## Flujos implementados

| Pantalla          | Descripción                                              |
|-------------------|----------------------------------------------------------|
| `ScreenLogin`     | Login con logo SVG animado y confetti                   |
| `ScreenDashboard` | Lista de mascotas, acciones rápidas, actividad reciente |
| `ScreenPetDetail` | Tabs: Ficha · Historial médico · QR                     |
| `ScreenRegister`  | Alta de mascota en 2 pasos                              |
| `ScreenScanner`   | Acceso vet/refugio por QR o ID (sin cuenta)             |
| `ScreenFoundPet`  | Vista pública: foto, nombre, edad, botón WhatsApp       |
| `ModalDetail`     | Detalle completo de una entrada médica                  |
| `ModalAddEntry`   | Formulario para agregar entrada al historial            |

---

## Próximos pasos (backend)

- [ ] Auth con **NextAuth.js** o **Supabase Auth**
- [ ] Base de datos: **Supabase** (PostgreSQL) o **PlanetScale**
- [ ] API Routes en `src/app/api/` para CRUD de mascotas y registros
- [ ] Generación real de QR con `qrcode` o `react-qr-code`
- [ ] Push notifications con **Firebase Cloud Messaging**
- [ ] Upload de fotos con **Cloudinary** o **Supabase Storage**
- [ ] Ruta pública `/mascota/[id]` para la vista "encontré esta mascota"
