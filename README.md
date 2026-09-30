# GjilanHub

GjilanHub është platformë komunitare për qytetin e Gjilanit. Ajo mundëson publikimin e njoftimeve, shfaqjen e reklamave lokale, motit, lajmeve komunale dhe menaxhim administrativ të përmbajtjes.

## Teknologjitë

- **Frontend:** React, Vite, React Router, Framer Motion dhe Lucide React
- **Backend:** Node.js, Express dhe Mongoose
- **Databaza:** MongoDB
- **Ngarkimi i skedarëve:** Multer

## Struktura e projektit

```text
GjilanHub/
├── backend/       # Express API dhe konfigurimi i MongoDB
├── frontend/      # Aplikacioni React/Vite
├── package.json   # Komandat kryesore të projektit
└── README.md
```

## Kërkesat

- Node.js 18 ose më i ri
- npm
- MongoDB Atlas ose një instancë lokale MongoDB

## Instalimi

Instalo varësitë për secilën pjesë të projektit:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

## Konfigurimi i backend-it

Krijo skedarin `backend/.env` duke përdorur `backend/.env.example` si bazë.

```env
PORT=4000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_SECRET=vendos-nje-secret-te-forte
APP_URL=http://localhost:5173
ADMIN_EMAILS=admin@example.com
BOOTSTRAP_ADMIN_EMAIL=admin@example.com
BOOTSTRAP_ADMIN_PASSWORD=Password123
```

Variablat SMTP janë opsionale. Pa to, linku për verifikimin e email-it shfaqet në log-un e backend-it.

## Nisja në zhvillim

Nise backend-in në një terminal:

```bash
npm run backend
```

Nise frontend-in në një terminal tjetër:

```bash
npm run frontend
```

Pastaj hape aplikacionin në:

```text
http://localhost:5173
```

Backend API ekzekutohet në:

```text
http://localhost:4000
```

## Komandat

| Komanda | Përshkrimi |
| --- | --- |
| `npm run backend` | Nis backend-in me nodemon |
| `npm run backend:start` | Nis backend-in pa nodemon |
| `npm run frontend` | Nis frontend-in me Vite |
| `npm run build` | Krijon build-in e frontend-it për prodhim |

## Endpoint-et kryesore

- `GET /api/health` – statusi i API-së dhe databazës
- `GET /api/posts` – postimet publike
- `GET /api/ads` – reklamat aktive
- `GET /api/categories` – kategoritë e postimeve
- `GET /api/weather` – moti për Gjilan
- `GET /api/news` – lajmet nga Komuna e Gjilanit
- `POST /api/auth/signup` – regjistrimi
- `POST /api/auth/login` – kyçja

## Shënime për integrimet e jashtme

`/api/news` merr lajmet nga `https://gjilan.rks-gov.net/lajmet/`, ndërsa `/api/weather` përdor Open-Meteo. Backend-i duhet të ketë qasje në internet dhe DNS funksional që këto të dhëna të ngarkohen.

Nëse `GET /api/health` shfaq `"database":"disconnected"`, kontrollo vlerën e `MONGO_URI`, kredencialet e MongoDB Atlas dhe rregullat e qasjes në rrjet.
