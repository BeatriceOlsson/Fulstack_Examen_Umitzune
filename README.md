# Examensarbete – Fullstack-utvecklare

Detta projekt är ett examensarbete inom utbildningen Fullstack-utvecklare hösten 2026. Applikationen består av ett React/Vite-gränssnitt och ett Fastify API som hämtar produkter och kategorier från MongoDB.

## Funktioner:

### Front-end

- Visning av senaste produkter och senaste kategorier.
- Produktdetaljer med dynamisk URL.
- Påbörjad varukorgshantering med React Context.

### Back-end

- Hämta och spara data i MongoDB med Fastify API.
- Validering av data med type interface.

## Använda tekniker i projektet:

### Front-end

- React 19
- React Router 7
- Vite 8
- JavaScript
- CSS
- ESLint

### Back-end

- Node.js
- TypeScript
- Fastify 5
- MongoDB
- Fastify Cors

## Projektstruktur

### Front-end

- `Components`: Återanvändbara kommponenter som bygger dellar i pages.
- `Context`: Global state-hanterare.
- `Hooks`: Custom hooks för logick och datahämtning.
- `Pages`: Grund sidorna som bygger platformen.
- `Provider`: Global state-logick.
- `App.jsx`: Huvudkommponent och routing.
- `main.jsx`: Startpunkt för applickation.

### Back-end

- `server.ts`: huvud filen som startar applikationen och kopplar ihop alla delar.
- `routes`: API-rutter för “Category och Producter.”
- `schemas`: Validerar inkommande data i HTTP.
- `services`: Återanvändbara funtioner.
- `types`: Interface för Produckter och Categori.

## Installation

```
1. Installera beroenden i båda projektmapparna:

cd Backend
npm install

cd Frontend
npm install


2. Skapa en `.env`-fil i `Backend/`:

MONGO_URI=mongodb://localhost:27017/mydatabase
PORT=3000

3. Skapa en `.env`-fil i `Frontend/`:

VITE_BACKEND_URL=http://localhost:3000

`VITE_BACKEND_URL` måste vara API-serverns basadress utan avslutande snedstreck.

4. Starta projektet

Back-end
bash
cd Backend
npm run dev

Utvecklingsservern startar på `http://localhost:3000` som standard.

Front-end
bash
cd Frontend
npm run dev

Vite skriver ut den lokala adressen i terminalen, vanligtvis `http://localhost:5173`.

```

## API-dokumentation

### Product

GET/api/products<br/>
Hämtar alla producket från DB vid anrop och skickar JSON datan vidare till front-end.\
Kräver JWT: Nej\
Admin: Nej\

GET/api/products/:_id<br/>
Hämtar matchande produckt till id och kollar om produckt fins med matchande id.\
Kräver JWT: Nej\
Admin: Nej\
Data som krävs i request: {\
    &emsp;"_id": "Produckt id";\
}\

POST/api/products<br/>
Sparar ny produckt i DB om categoriId matcahr ett existerande categori i DB. Kontrolerar även att datan som skickas fyller kraven angivet i productsSchemas.ts.\
Kräver JWT: Nej, då JWS inte skappats\
Admin: Nej\
Data som krävs i request: {\
    &emsp;title: "Titeln för produckten";\
    &emsp;price: Priset för produckten;\
    &emsp;images: ["Array med Base64 data UIR text"];\
    &emsp;amount: Antal av produkten;\
    &emsp;specifications?: Valfri text om produkten och kan vara undifined;\
    &emsp;productInformation?: ["Produckt information som sparas som array och kan vara undefined"];\
    &emsp;categoryId: "Id till categori";\
}\

### Category

GET/api/categorys<br/>
Hämmtar alla categorier från DB vid anrop och skickar det vidare till front-end.\
Kräver JWT: Nej\
Admin: Nej\

POST/api/categorys<br/>
Sparar ny categori om datan som skickas fyller alla kraven som anges i categorysSchemas.ts\
Kräver JWT: Nej, då JWT inte skappats\
Admin: Nej\
Data som krävs i request: {\
    &emsp;name: "Categorins namn";\
    &emsp;image: "Bild som Base64 data UIR text";\
}\
