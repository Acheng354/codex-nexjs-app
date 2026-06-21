# Billing Dev

Next.js application with email/password authentication built with Auth.js,
Prisma, and SQLite.

## Features

- Login and registration with Auth.js Credentials
- Password hashing with bcrypt
- SQLite persistence through Prisma ORM
- Protected dashboard route
- Form validation with Zod
- Unit and component tests with Vitest and Testing Library

## Setup

Install dependencies:

```bash
npm install
```

Copy the environment template:

```bash
copy .env.example .env
```

Generate a secure `AUTH_SECRET`, then update `.env`.

Create the SQLite database and generate Prisma Client:

```bash
npm run db:migrate
npm run db:generate
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm test
npm run test:watch
npm run lint
npm run build
npm run db:studio
```
