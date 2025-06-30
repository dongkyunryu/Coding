# Coding Project

This repository contains multiple example projects.

- **new_project**: simple Python script printing "Hello, World!"
- **backend**: Spring Boot application exposing `/sco` API using MariaDB.
- **frontend**: minimal React app fetching data from the backend.

## Backend

The backend uses Spring Boot and MariaDB. The `sco` table has the following columns:

| column | type     | constraints |
|--------|----------|-------------|
| co_cd  | varchar(4) | primary key, not null |
| co_nm  | varchar(4) | not null |
| usr_yn | varchar(4) | not null |

Run with Maven:

```bash
cd backend
mvn spring-boot:run
```

## Frontend

A small React application is located in the `frontend` directory. After installing dependencies with npm, you can start it:

```bash
cd frontend
npm install
npm start
```
