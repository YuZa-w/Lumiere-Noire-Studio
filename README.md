# Lumiere Noire Studio

Site vitrine luxe pour un studio photo specialise dans les marques premium.

## Structure

- `backend/` : serveur Java leger avec API JSON.
- `frontend/` : application Angular standalone.

## Lancer le backend Java

```bash
cd backend
javac -d out src/main/java/com/lumierestudio/Application.java
java -cp out com.lumierestudio.Application
```

API disponible sur `http://localhost:8081/api`.

## Lancer le frontend Angular

```bash
cd frontend
npm install
npm run start
```

Interface disponible sur `http://localhost:4200`.

Le frontend utilise l'API Java si elle est lancee, puis bascule sur des donnees locales si necessaire.

## Lancer avec Docker

Depuis la racine du projet :

```bash
docker compose up --build
```

- Frontend : `http://localhost:4200`
- Backend : `http://localhost:8081/api`

Pour arreter les conteneurs :

```bash
docker compose down
```
