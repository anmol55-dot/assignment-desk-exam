# Assignment Submission System

Problem 23, Part B, Stage 1. The Express API stores assignment links and evaluations in MongoDB. React integration waits for Checkpoint 1 approval.

## Start on this Mac

The local environment is configured and the faculty account is seeded. If MongoDB is stopped, run this in a separate terminal and leave it open.

```sh
mongod --config /opt/homebrew/etc/mongod.conf
```

If the API is stopped, run these commands in another terminal.

```sh
cd "/Users/anmolsrivastav/Documents/ChatGPT/backend cia/assignment-system/backend"
npm start
```

The API base is `http://127.0.0.1:5001/api`. A GET request to `/api/submissions` without a token returns 401. There is no home page in Stage 1.

## First setup on a fresh copy

Install Node.js 22 or newer and start MongoDB Community locally on port 27017. From the project folder run

```sh
cd backend
npm ci
cp -n .env.example .env
openssl rand -hex 32
```

Use the generated value for `JWT_SECRET` in `.env`. Set `FACULTY_PASSWORD` to a private demo password. Leave `MONGO_URI=mongodb://127.0.0.1:27017/assignment_system` for local MongoDB. Check the faculty name and email, then run

```sh
npm run seed
npm start
```

Seeding hashes the faculty password. Running the seed again leaves an existing account unchanged. Public registration creates students only. Keep the environment file private.

## Checkpoint 1 in Postman

1. Import `Assignment-System.postman_collection.json` from this folder into Postman Desktop.
2. Open the collection's Variables tab. Set the local value of `facultyPassword` from `FACULTY_PASSWORD` in `backend/.env`. The default `facultyEmail` is `faculty@example.com`. Keep these values local. Use no active environment so it cannot override collection variables.
3. Run all four folders in order with one iteration, or send requests individually from the top. The first request generates two fresh student emails. The demo student password is `ExamDemo123!`. Login requests save the tokens, and creation saves `submissionId`.
4. Show the first student's pending assignment, the second student's empty list and the faculty list with the student's name. The sample PDF link is stored as text.
5. Show the expected errors. Invalid fields give 400, missing or invalid tokens give 401, forbidden operations give 403 and duplicate registration gives 409.
6. In the final folder, show Under Review, Evaluated and 86 marks. The student edit returns Pending with no marks. The last two requests delete the assignment and confirm 404. Pause before deletion to inspect the record.

A successful run has 44 requests and 106 passing assertions. Each run leaves two student accounts in the database. Fresh emails allow repeat demonstrations. The API accepts optional numeric marks from 0 through 100, including decimals. Tokens expire after two hours.

After the examiner verifies the backend, approve Stage 2 to begin React integration.
