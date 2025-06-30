# Sco Backend

Spring Boot application connected to MariaDB. Provides `/sco` endpoint returning all entries from the `sco` table.

## Running

```
cd backend
mvn spring-boot:run
```

The database connection is configured in `src/main/resources/application.properties`.
