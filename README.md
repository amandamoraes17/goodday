# Gooday — Landing Page (React + JavaScript)

Landing page de conversão de 8 blocos do aplicativo **Gooday**, construída com **React (Vite)** no frontend e **Node.js + Express (JavaScript)** no backend, seguindo o Design System em [gooday-design-system.html](./gooday-design-system.html).

## Estrutura

- `design-system/` — Tokens CSS (`tokens.css`), estilos base (`base.css`) e tokens JS (`tokens.js`)
- `gooday-design-system.html` — Catálogo visual interativo do Design System
- `COPY.md` — Copy completa de 8 blocos (`direct-response-copywriter`)
- `DESIGN_SYSTEM.md` — Documentação técnica do Design System e contratos da API
- `client/` — Frontend em React + Vite
- `server/` — Backend em JavaScript (Node.js + Express)

## Como rodar localmente (1 comando)

Na raiz do projeto:
```bash
npm run dev
```

Isso inicia automaticamente:
- **Backend (API):** `http://localhost:3001`
- **Frontend (React):** `http://localhost:5173` (com proxy automático `/api/*` → `:3001`)

Se precisar reinstalar as dependências em outra máquina:
```bash
npm run install:all
```
