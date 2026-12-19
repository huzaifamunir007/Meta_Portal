# MetaPortal

MetaPortal currently contains a Vite + TypeScript client and an Express server package.

## Client

```powershell
cd Client
npm install
npm run dev
```

To create a production build:

```powershell
npm run build
```

## Server

```powershell
cd Server
npm install
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `Server/.env` to your MongoDB connection string, then start the API:

```powershell
npm run server
```

## Project structure

- `Client/` - Vite frontend using TypeScript, Tailwind CSS, and the Tailwind Vite plugin.
- `Server/` - Express API that connects to MongoDB before accepting requests.

`Client/tsconfig.json` configures TypeScript for the frontend. It is separate from this README and is not a substitute for project documentation.
