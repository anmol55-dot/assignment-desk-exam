# Assignment Submission System

Students submit assignment links and see marks. Faculty review student work and update evaluations. The frontend uses React, Vite, Axios and React Router. The backend uses Express, JWT, bcrypt and PostgreSQL. The original MongoDB implementation is preserved in Git history.

## Local setup

Use Node.js 22.12+ or 24+, npm and PostgreSQL 17. On this Mac the local database and configuration already exist. If PostgreSQL is stopped, run the first command below. On a new setup create the database once with the second command.

```sh
brew services start postgresql@17
/opt/homebrew/opt/postgresql@17/bin/createdb assignment_system_exam
```

Start the API in one terminal.

```sh
cd "/Users/anmolsrivastav/Documents/ChatGPT/backend cia/assignment-system/backend"
npm ci
cp -n .env.example .env
# On first setup set DATABASE_URL, a random JWT_SECRET and a private FACULTY_PASSWORD in .env.
npm run seed
npm start
```

Start React in a second terminal.

```sh
cd "/Users/anmolsrivastav/Documents/ChatGPT/backend cia/assignment-system/frontend"
npm ci
cp -n .env.example .env
npm run dev
```

Open http://localhost:5173. The API listens on port 5001. Use `npm run build` in the frontend folder for a production build.

## Examiner demo

Register a student, sign in and submit a title, subject and HTTP(S) file URL. In a separate browser session sign in with the faculty credentials from the backend environment. Evaluate the submission and enter marks. Refresh the student dashboard to see the result. Edit the evaluated assignment to reset it to Pending, then delete it. Keep the faculty password private. Re-running the seed preserves the existing account and password.

## Hosting configuration

Render runs the Node service from `assignment-system/backend` and connects to Render Postgres using its internal `DATABASE_URL`. The start command seeds faculty before starting Express. Set the exact production frontend origin in `FRONTEND_URL`, without a trailing slash. Supply a strong production JWT secret and separate faculty password through hosting environment variables. The free Render database expires after 30 days.

Vercel builds `assignment-system/frontend` with `npm run build` and serves `dist`. Set production `VITE_API_URL` to the deployed backend URL including `/api` before building. No database or authentication secrets belong in Vercel's frontend configuration. Direct dashboard links are routed through `vercel.json`.

## Checkpoint 1 in Postman

1. Import `Assignment-System.postman_collection.json` from this folder into Postman Desktop.
2. Open the collection's Variables tab. Set the local value of `facultyPassword` from `FACULTY_PASSWORD` in `backend/.env`. The default `facultyEmail` is `faculty@example.com`. Keep these values local. Use no active environment so it cannot override collection variables.
3. Run all four folders in order with one iteration, or send requests individually from the top. The first request generates two fresh student emails. The demo student password is `ExamDemo123!`. Login requests save the tokens, and creation saves `submissionId`.
4. Show the first student's pending assignment, the second student's empty list and the faculty list with the student's name. The sample PDF link is stored as text.
5. Show the expected errors. Invalid fields give 400, missing or invalid tokens give 401, forbidden operations give 403 and duplicate registration gives 409.
6. In the final folder, show Under Review, Evaluated and 86 marks. The student edit returns Pending with no marks. The last two requests delete the assignment and confirm 404. Pause before deletion to inspect the record.

A successful run has 44 requests and 106 passing assertions. Each run leaves two student accounts in the database. Fresh emails allow repeat demonstrations. The API accepts optional numeric marks from 0 through 100, including decimals. Tokens expire after two hours.

