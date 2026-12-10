#!/bin/bash
set -eu

api=http://127.0.0.1:5001/api
email="demo$(date +%s)@example.com"
echo "Student email: $email"

# Show the HTTP code and JSON, then check the expected result.
result=$(mktemp)
trap 'rm -f "$result"' EXIT
check() {
  echo "HTTP $code (expected $1)"
  jq 'if type == "array" then . elif .token then .token = "[JWT saved for the next requests]" else . end' "$result"
  if [ "$code" != "$1" ] || ! jq -e "$2" "$result" > /dev/null; then
    echo "FAIL — check the response above."
    exit 1
  fi
  echo "PASS"
}

echo
read -r -p "1. POST /api/auth/register — Press Enter to register a student "
code=$(curl -sS -o "$result" -w '%{http_code}' -X POST "$api/auth/register" \
  -H 'Content-Type: application/json' \
  -d "{\"name\":\"Demo Student\",\"email\":\"$email\",\"password\":\"ExamDemo123!\"}")
check 201 '.user.role == "student" and (.user | has("password") | not)'

echo
read -r -p "2. POST /api/auth/login — Press Enter to sign in "
code=$(curl -sS -o "$result" -w '%{http_code}' -X POST "$api/auth/login" \
  -H 'Content-Type: application/json' \
  -d "{\"email\":\"$email\",\"password\":\"ExamDemo123!\"}")
check 200 '.user.role == "student" and (.token | length > 0)'
token=$(jq -r '.token' "$result")

echo
read -r -p "3. POST /api/submissions — Press Enter to submit an assignment "
code=$(curl -sS -o "$result" -w '%{http_code}' -X POST "$api/submissions" \
  -H "Authorization: Bearer $token" -H 'Content-Type: application/json' \
  -d '{"title":"REST API Practical","subject":"Backend Development","fileUrl":"https://example.com/practical.pdf"}')
check 201 '.status == "Pending" and (._id | length == 24)'
id=$(jq -r '._id' "$result")

echo
read -r -p "4. GET /api/submissions — Press Enter to view my submissions "
code=$(curl -sS -o "$result" -w '%{http_code}' "$api/submissions" \
  -H "Authorization: Bearer $token")
check 200 "length == 1 and .[0]._id == \"$id\""

echo
read -r -p "5. PUT /api/submissions/$id — Press Enter to edit the title "
code=$(curl -sS -o "$result" -w '%{http_code}' -X PUT "$api/submissions/$id" \
  -H "Authorization: Bearer $token" -H 'Content-Type: application/json' \
  -d '{"title":"REST API Practical Revised","subject":"Backend Development","fileUrl":"https://example.com/practical.pdf"}')
check 200 "._id == \"$id\" and .title == \"REST API Practical Revised\""
echo "All five API tests passed."
