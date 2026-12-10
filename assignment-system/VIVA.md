# Viva notes for Problem 23

**Architecture.** Express routes choose the controller. Middleware checks the request first. Controllers use model functions with parameterized SQL to read and write PostgreSQL rows. Express sends JSON responses.

## Endpoints and CRUD

CRUD means create, read, update and delete. Each path below starts with `/api`.

| Method | Path | Purpose and access |
| --- | --- | --- |
| POST | /auth/register | Create a student account publicly |
| POST | /auth/login | Check credentials and return a JWT |
| POST | /submissions | Student creates an assignment |
| GET | /submissions | Students read their own list. Faculty read all |
| GET | /submissions/:id | Owner or faculty reads one |
| PUT | /submissions/:id | Owner replaces title, subject and file URL |
| PATCH | /submissions/:id/status | Faculty updates status or marks |
| DELETE | /submissions/:id | Owner deletes one |

**PUT and PATCH.** PUT requires all three editable assignment fields. PATCH accepts just the evaluation fields that need changing. Editing evaluated work resets it to Pending and removes marks.

**Middleware order.** The logger records the final HTTP status. CORS allows the configured frontend origin. The JSON parser reads the body. Protected routes check the token, then apply role, ID, ownership and input checks where needed. Errors passed to `next(error)` reach the final error handler.

**Passwords.** Registration and the faculty seed use `bcrypt.hash(password, 10)`. bcrypt adds a random salt. Login uses `bcrypt.compare` to check the password against the stored hash. API responses exclude passwords.

**JWT.** Login signs the user ID with `jwt.sign` and a secret from the environment. The client sends `Authorization: Bearer <token>`. The server uses `jwt.verify` to check the signature and expiry, then loads the user's current role from PostgreSQL.

**Authorization.** A 401 means authentication failed, for example an expired token. A 403 means a signed-in user lacks permission. A student cannot evaluate work or access another student's submission. Faculty can change only evaluation fields.

**PostgreSQL.** The users table has a unique email. Each submission references its owner through a foreign key. A JOIN retrieves the student name. The submission stores a link, status, optional marks and timestamps. The file stays at the supplied link.

**Submission flow.** A student logs in and sends a POST with a token, title, subject and URL. Express verifies the student and validates the fields. The controller takes the owner ID from the authenticated user. PostgreSQL saves the submission as Pending. Express returns 201 and the record. Faculty can review it with PATCH. The student reads the result with GET.

**React communication.** Axios sends JSON requests to Express using `VITE_API_URL`. An interceptor attaches the token from session storage to protected requests. React Router selects the correct dashboard. An effect loads submissions and state updates the screen after a successful save or delete. An expired token sends the user back to login.
