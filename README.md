# BBI Züri West – Essensplanung (Starter)

Eigenständiger Nachbau der öffentlich sichtbaren Essensplanungs-Oberfläche.
Stack: Next.js + TypeScript + Prisma + SQLite.

## Start
1. `npm install`
2. `cp .env.example .env`
3. `npx prisma migrate dev --name init`
4. `npm run seed`
5. `npm run dev`

Öffne danach http://localhost:3000.

Demo-Zugang:
- Benutzer: `admin`
- Passwort: `admin123`

Hinweis: Dies ist eine eigenständige Implementierung und enthält keinen proprietären Backend-Code der Originalseite.
