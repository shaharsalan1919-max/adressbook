# Addressbook
This project was generated to match the Dockerizing Node.js tutorial PDF.

How to run locally (with Docker Compose):
1. docker compose up -d
2. docker compose run addressbook npm run migrate
3. Access: http://localhost:3000/persons/all

Files included:
- app.js
- routes/persons.js
- database.js
- Dockerfile
- docker-compose.yml
- processes.json
- bin/migrate.js
- tests (database.test.js)
