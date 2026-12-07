# Aurora CS Course Scheduler

CSC3700 Final Milestone. Authors: Christopher Baker and Aidan Murphy.

## Setup

1. Clone and check out the branch:

```
git clone https://github.com/ChrisBakerOps/course-scheduler
cd course-scheduler
git checkout milestone3
```

2. Generate the shared secret and copy the output:

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

3. Create `auth-server/.env` (`cp auth-server/.env.example auth-server/.env`):

```
PORT=3001
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
CLIENT_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=<the secret>
```

4. Create `server/.env` (`cp server/.env.example server/.env`):

```
PORT=3002
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
CLIENT_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=<the same secret>
```

5. Create the root `.env` (`cp .env.example .env`):

```
VITE_API_BASE_URL=http://localhost:3002
VITE_AUTH_URL=http://localhost:3001
```

6. Run these SQL files on the database, in order:

```
server/sql/schema.sql
server/sql/seed.sql
server/sql/migration.sql
```

7. Seed the users (`student1`, `student2`, `student3`, password `password123`):

```
cd auth-server
npm install
node util/seed.js
```

## Run

Three terminals:

```
cd auth-server
npm install
node server.js
```

```
cd server
npm install
npm run dev
```

```
npm install
npm run dev
```

Open http://localhost:5173 and log in as `student1` / `password123`.

## Tests

Run `server/requests.http` in WebStorm, top to bottom.