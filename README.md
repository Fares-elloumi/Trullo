# TRULLO - Backend

## Mål / Uppdrag

Ett REST API byggt med **Node.js**, **Express**, **TypeScript** och **MongoDB**.  
API:et hanterar **Users** och **Tasks**, där användare kan tilldelas uppgifter och varje uppgift kan ha olika status.


***

## Teoretiska resonemang  
### Motivera ditt val av databas  
Jag har valt MongoDB (NoSQL) som databas för denna applikation av följande skäl:
Flexibilitet i datastruktur, document-orienterad modell, bra för hierarkisk data och skalbarhet. 

***

### Redogör vad de olika teknikerna (ex. verktyg, npm-paket, etc.) gör i applikationen  
- **Express:**  Webbserver och routing.  
- **TypeScript:**  Typningssäkerhet och bättre utvecklarupplevelse.  
- **Mongoose:**  ODM för MongoDB med schema-validering.  
- **bcrypt:**  Hashning av lösenord för säker användardata.  
- **dotenv:**  Hantering av miljövariabler.  
- **Nodemon:**  Automatisk omstart vid filändringar under utveckling.   

***

### Redogör översiktligt hur applikationen fungerar  
API:et hanterar Users och Tasks med följande logik:

**Users:**  har namn, email och lösenord.
-Lösenord lagras aldrig i klartext utan hashas med bcrypt. 
-Vid hämtning av users exkluderas lösenordet.
-Lösenord hashas med bcrypt.  
-Varje user kan ha 0 eller flera tasks.

**Tasks:**  har titel, beskrivning, status och kan tilldelas en user. 
-Status: to-do, in progress, blocked, done.
-Tasks kan kopplas till en user med `assignedTo`.  
-När en task markeras som done sätts finishedAt automatiskt. 

**Felhantering:**    
-400 → Ogiltiga ID:n eller fält.
-404 → Resursen finns inte.
-409 → Dubbletskonflikt.
-500 → Serverfel.
  

**Seed-data:**  
-`npm run seed` skapar 2 användare och 4 tasks.  

***


###  API Endpoints

**Users:**
- `POST /api/users` - Skapa en ny user (lösenord hashas automatiskt).
- `GET /api/users` - Hämta alla users (utan lösenord).
- `GET /api/users/:id` - Hämta en user med tillhörande tasks.
- `PUT /api/users/:id` - Uppdatera en user.
- `DELETE /api/users/id` - Ta bort en user.

**Tasks:**
- `POST /api/tasks` - Hämta alla tasks.
- `GET /api/tasks` - Hämta alla users (utan lösenord).
- `GET /api/tasks/:id` - Hämta en task (med assigned user).
- `PUT /api/tasks/:id` - Uppdatera en task.
- `DELETE /api/tasks/id` - Ta bort en task.

***

## Installation & körning

### 1. Klona projektet

git clone https://github.com/Fares-elloumi/Trullo
cd trullo

### 2. Installera beroenden
```
npm install
```

### 3. Skapa .env-fil 
Kopiera `.env.example` och fyll i dina egna värden:
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
PORT=3000
BCRYPT_SALT_ROUNDS=10
```

### 4. Starta servern
För utveckling med live reload:
```
npm run dev
```

### 5. Seed script
Seed testdata:
```
npm run seed

```
  
  