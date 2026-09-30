# Kontrolli funksional — 21 shtator 2026

Projekti u nis në http://localhost:5173 dhe u hap në Chrome. Backend-i është në portin 4000.

## Rezultatet

- Build i frontend-it: kalon. Kontrolli sintaksor i backend-it: kalon.
- Chrome: `/`, `/login`, `/signup`, `/verify-email`, `/advertise` hapen pa gabime JavaScript gjatë kontrollit. `/user` dhe `/admin` ridrejtojnë te `/login` kur nuk ka sesion.
- Pamja mobile 390 × 844: pa tejkalim horizontal në faqen kryesore.
- Kalimi mes pesë kategorive: pa gabime JavaScript. Kërkimi në hartë shfaq gjendjen bosh dhe zgjedhja Policia ndryshon hartën.
- 32 endpoint-e u kontrolluan përmes proxy-t të frontend-it. 8 përgjigjen me HTTP 200; 24 me HTTP 503 dhe `database_unavailable`.
- MongoDB: `querySrv ENOTFOUND`. DNS-i i cluster-it të konfiguruar nuk ekziston, edhe gjatë verifikimit jashtë sandbox-it. Duhet një `MONGO_URI` funksional në `backend/.env`.
- Moti: të dhëna reale nga Open-Meteo, pa fallback në përgjigjen e testuar.
- Lajmet: 5 lajme nga burimi komunal, pa header-in e cache-it në përgjigjen e testuar.
- Postimet kthejnë listë bosh kur databaza mungon. Reklamat dhe përmbajtja e përgjithshme kthejnë të dhëna rezervë. HTTP 200 në këto endpoint-e nuk provon funksionimin e databazës.

## Probleme të identifikuara

1. Hyrja, regjistrimi, verifikimi i email-it, profili, njoftimet, postimet, raportimet dhe administrimi bllokohen nga mungesa e databazës. Rrjedhat e suksesshme të ruajtjes/ngarkimit/moderimit nuk mund të verifikohen në këtë gjendje.
2. `/advertise` dërgon pa autentikim te `POST /api/ads`, i cili kërkon administrator. Formulari nuk mund të përfundojë si përdorues publik as pas rregullimit të databazës.
3. Formulari i reklamimit shënon `paymentStatus=paid` në klient; nuk ka integrim real me procesues pagese. Nuk u provua pagesë dhe nuk u futën të dhëna kartele.
4. Disa lidhje të footer-it, përfshirë Privacy Policy dhe rrjetet sociale, janë ende `href="#"`.
5. `/api/categories` kthen kategori të vjetra që nuk përputhen me pesë kategoritë kryesore të ndërfaqes.
6. Lint pas rregullimit: 35 gabime, 3 paralajmërime. Përfshihen kod i paarritshëm në admin, variabla të papërdorura dhe probleme të React hooks/komponentëve të deklaruar gjatë renderimit.

## Rregullimi i bërë

Butoni Raporto në kartelën Kerkoj thërriste një funksion jashtë scope-it të komponentit. Tani callback-u kalon nga Home përmes `onReport`; butoni është i çaktivizuar në preview ku nuk ka callback. Build-i kalon dhe lint nuk raporton më `no-undef`.

Klikimi i raportimit u verifikua në Chrome me një postim të simuluar: dialogu u hap pa gabime. Kjo provon lidhjen e callback-ut në UI, jo ruajtjen e raportimit në databazë. Rezultatet janë në `.qa-tools/interactions.json`.

## Evidenca dhe kufijtë

- `.qa-tools/results.json`: përgjigjet për secilin endpoint dhe rrugë.
- `.qa-tools/desktop.png`, `.qa-tools/mobile.png`: pamjet e testuara.
- `lint-check.json`: rezultati i plotë i lint-it.
- Kërkesat e shkrimit përdorën payload bosh dhe ID testimi pa sesion; të gjitha u refuzuan me 503. Nuk u ndryshuan të dhëna përdoruesish.

Për kontroll të plotë duhen fillimisht databaza aktive dhe më pas prova të regjistrimit, hyrjes, publikimit, ngarkimit të skedarëve dhe moderimit me llogari testimi. Ky kontroll nuk certifikon të gjitha funksionet si funksionale.
