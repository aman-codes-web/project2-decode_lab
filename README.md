# Backend CRUD API

Node.js + Express + Prisma + PostgreSQL backend with full CRUD operations for User management.

## Tech Stack

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

## Project Structure

```
project2/
├── server.js
├── prisma/
│   └── schema.prisma
├── routes/
│   └── userRoutes.js
├── controllers/
│   └── userController.js
├── middleware/
│   └── errorHandler.js
├── .env.example
├── package.json
└── README.md
```

## User Schema

| Field     | Type     | Constraints              |
|-----------|----------|--------------------------|
| id        | Int      | Primary Key, Auto Increment |
| name      | String   | NOT NULL                 |
| email     | String   | NOT NULL, UNIQUE         |
| age       | Int      | NOT NULL, >= 0           |
| createdAt | DateTime | Default: now()           |

## Setup

1. Clone the repo

```bash
git clone <repo-url>
cd project2
```

2. Install dependencies

```bash
npm install
```

3. Create a PostgreSQL database

```sql
CREATE DATABASE crud_db;
```

4. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and update `DATABASE_URL` with your PostgreSQL credentials.

5. Run Prisma migration

```bash
npm run prisma:migrate
```

6. Start the server

```bash
npm run dev
```

Server will start on `http://localhost:3000`

## API Endpoints

| Method | Endpoint     | Description       | Status Codes     |
|--------|-------------|-------------------|------------------|
| POST   | /users      | Create a user     | 201, 400, 409    |
| GET    | /users      | Get all users     | 200              |
| GET    | /users/:id  | Get user by id    | 200, 404         |
| PATCH  | /users/:id  | Update a user     | 200, 404, 409    |
| DELETE | /users/:id  | Delete a user     | 200, 404         |

## Error Handling

- `400` - Bad request (missing fields, invalid data)
- `404` - User not found
- `409` - Duplicate email conflict
- `500` - Internal server error
