# React Boilerplate

Ready-to-use React + TypeScript boilerplate with:

- Vite
- React Router
- Redux Toolkit + React Redux
- Axios API client
- Feature-first folder architecture

## Commands

```bash
npm install
npm run dev
npm run build
npm run typecheck
```

## Environment

Copy `.env.example` to `.env` and update:

```bash
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
```

## Folder structure

```txt
src/
  app/                # app bootstrap (store/router/hooks)
  components/         # shared layout/components
  features/           # domain features (slice + api)
  pages/              # route pages
  services/           # http client and infra
  styles/             # global styles
  types/              # shared types
```
