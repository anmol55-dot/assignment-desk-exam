CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  password text NOT NULL,
  role text NOT NULL CHECK (role IN ('student', 'faculty'))
);
CREATE TABLE IF NOT EXISTS submissions (
  id text PRIMARY KEY,
  title text NOT NULL,
  subject text NOT NULL,
  file_url text NOT NULL,
  student_id text NOT NULL REFERENCES users(id),
  status text NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Under Review', 'Evaluated')),
  marks double precision CHECK (marks BETWEEN 0 AND 100),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS submissions_student_created_idx ON submissions(student_id, created_at DESC);
