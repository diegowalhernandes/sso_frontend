# ServiceHub - Frontend Next.js

[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=flat&logo=docker&logoColor=white)](https://docker.com)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

Frontend em **Next.js 14 App Router (TypeScript)** para consumir API FastAPI.

## ✨ Funcionalidades

- 🔐 **Autenticação completa** (login/registro)
- 🏠 **Dashboard** com informações do usuário
- 👥 **Lista de fornecedores** com pesquisa/filtro
- 📋 **Gerenciamento de pedidos** (criar/listar)
- ⭐ **Sistema de avaliações**
- 🛡️ **Proteção de rotas** no servidor
- 📱 **Design responsivo** com Tailwind CSS
- 🐳 **Containerização** com Docker

## 🚀 Como executar

### Com Docker (Recomendado)

```bash
# Desenvolvimento com hot reload
npm run docker:dev

# Produção
npm run docker:prod
```

### Localmente

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build && npm start
```

## 🔧 Configuração

### Variáveis de ambiente

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend requerido

O projeto espera um backend FastAPI rodando com estas rotas:

- `POST /auth/register` - Cadastro de usuário
- `POST /auth/login` - Login (retorna JWT)
- `GET /users` - Dados do usuário autenticado
- `GET /providers` - Lista de fornecedores
- `GET /service_requests` - Lista de pedidos
- `POST /service_requests` - Criar pedido
- `GET /reviews` - Lista de avaliações
- `POST /reviews` - Criar avaliação

## 🧪 Testes

```bash
npm run test
```

## 📁 Estrutura do projeto

```
├── app/                    # Páginas Next.js (App Router)
│   ├── dashboard/         # Dashboard do usuário
│   ├── login/            # Página de login
│   ├── providers/        # Lista de fornecedores
│   ├── service-requests/ # Gerenciamento de pedidos
│   └── reviews/          # Sistema de avaliações
├── lib/                   # Utilitários
│   ├── api.ts            # Cliente Axios configurado
│   └── auth.ts           # Gerenciamento de autenticação
├── __tests__/            # Testes unitários
└── middleware.ts         # Proteção de rotas
```

## 🐳 Docker

### Desenvolvimento
- Hot reload automático
- Volumes mapeados para desenvolvimento
- Comunicação com backend via `host.docker.internal`

### Produção
- Build otimizado
- Imagem leve baseada em Alpine Linux

## 🔒 Segurança

- JWT tokens armazenados de forma segura
- Proteção de rotas no middleware
- Interceptadores de erro para renovação de token
- Validação de formulários

## 📝 Licença

Este projeto é open source e está sob a licença MIT.

- `app/`: páginas (router)
- `lib/api.ts`: cliente Axios com interceptor e 401
- `lib/auth.ts`: helpers de token (localStorage/cookie)
- `middleware.ts`: proteção de rotas privadas (`/dashboard`, `/providers`, `/service-requests`, `/reviews`)
- `__tests__/`: testes com Vitest + Testing Library

## Rotas disponíveis

- `/`: home
- `/login`: login
- `/register`: cadastro
- `/dashboard`: área privada
- `/providers`: listagem de fornecedores + filtro
- `/service-requests`: listagem + criar pedido
- `/reviews`: listagem + criar avaliação

## Requisitos

- Backend FastAPI rodando em `http://localhost:8000`
- Rotas esperadas:
  - `POST /auth/register` (name, email, password)
  - `POST /auth/login` (email, password) → `{ access_token }`
  - `GET /users` (jwt)
  - `GET /providers` (jwt)
  - `GET /service_requests` (jwt)
  - `POST /service_requests` (jwt)
  - `GET /reviews` (jwt)
  - `POST /reviews` (jwt)

## Instalação

```bash
npm install
```

## Variáveis de ambiente

Crie `.env.local` (opcional):

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Rodar em dev

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Testes

```bash
npm run test
```

## Observações e ajustes necessários

- Verifique se o backend FastAPI habilita CORS para `http://localhost:3000`.
- Em produção, trocar `localStorage`/cookie simples por cookie HTTP-only preferencialmente.
- Incluir validações de UX (feedback de erro de rede, estados de erro/graceful)
- O middleware valida cookie `token` para proteger rotas; o token é salvo em cookie no login/logout.
- Se o backend usa nomes de campos diferentes (`accessToken`, `token`), ajuste `api.ts`.
