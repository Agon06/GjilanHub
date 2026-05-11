# GjilanHub

GjilanHub eshte nje platforme lokale per qytetin e Gjilanit ku perdoruesit mund te publikojne postime, shpallje, evente, kerkesa, njoftime humanitare dhe reklama lokale ne nje hapesire moderne dhe te organizuar.

Projekti eshte i ndertuar si `frontend + backend`:

- `frontend/` me React, Vite dhe Tailwind CSS
- `backend/` me Node.js, Express dhe MongoDB

## Cfare ofron platforma

- Marketplace lokal me kategori si `Blej`, `Shes`, `Kerkoj`, `Shpallje` dhe `Evente`
- Regjistrim dhe hyrje me autentikim `JWT`
- Verifikim email-i per llogarite e perdoruesve
- Panel admin per moderim postimesh, raporteve dhe perdoruesve
- Ngarkim imazhesh per postime dhe reklama
- Njoftime per perdoruesit
- Reklama lokale me rotacion
- Moti per Gjilanin
- Lajme lokale te marra nga burime publike

## Teknologjite

- React 19
- Vite
- Tailwind CSS
- Framer Motion
- Express
- MongoDB + Mongoose
- JWT
- Multer
- Nodemailer

## Struktura e projektit

```text
GjilanHub/
├─ backend/
│  ├─ index.js
│  └─ package.json
├─ frontend/
│  ├─ src/
│  ├─ public/
│  └─ package.json
├─ package.json
└─ README.md
```

## Instalimi

Duhet te kesh te instaluara:

- Node.js
- npm
- MongoDB Atlas ose nje instance lokale MongoDB

Instalo varesite:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

## Konfigurimi i ambientit

Krijo nje file `backend/.env` me keto vlera:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/gjilanhub
JWT_SECRET=vendos-nje-secret-te-forte
APP_URL=http://localhost:5173

ADMIN_EMAILS=admin@example.com
BOOTSTRAP_ADMIN_EMAIL=admin@example.com
BOOTSTRAP_ADMIN_PASSWORD=Admin1234

SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

Shenime:

- `MONGO_URI` eshte e domosdoshme qe backend-i te startoje.
- Nese `SMTP_*` lihet bosh, linku i verifikimit te email-it do te shfaqet ne console.
- `ADMIN_EMAILS` duhet te permbaje email-et qe kane rol `admin`.

## Si niset projekti

Nis backend-in:

```bash
npm run backend
```

Nis frontend-in ne nje terminal tjeter:

```bash
npm run frontend
```

Frontend-i hapet zakonisht ne:

```text
http://localhost:5173
```

Backend API punon ne:

```text
http://localhost:4000
```

Vite eshte konfiguruar me proxy per:

- `/api`
- `/uploads`

## Scripts kryesore

Ne root:

```bash
npm run backend
npm run backend:start
npm run frontend
npm run build
```

## API kryesore

Disa nga endpoint-et me te rendesishme:

- `/api/auth/signup`
- `/api/auth/login`
- `/api/auth/verify-email`
- `/api/posts`
- `/api/reports`
- `/api/ads`
- `/api/notifications`
- `/api/admin/summary`
- `/api/weather`
- `/api/news`

## Build per production

Per te ndertuar frontend-in:

```bash
npm run build
```

Build-i gjenerohet ne:

```text
frontend/dist
```

## Vrejtje

- Projekti perdor `uploads/` ne backend per ruajtjen e imazheve.
- Duhet nje databaze funksionale MongoDB qe shumica e funksioneve te punojne si duhet.
- Ne mungese te databazes ose sherbimeve te jashtme, disa pjese te platformes kthejne fallback data.

## Repository

GitHub: `https://github.com/Agon06/GjilanHub`
