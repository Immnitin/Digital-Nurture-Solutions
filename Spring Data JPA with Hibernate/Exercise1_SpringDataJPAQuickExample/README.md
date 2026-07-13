# Exercise 1: Spring Data JPA - Quick Example

A Spring Boot application showcasing basic setup, table mapping, repository configuration, transaction management, and logging using Spring Data JPA, Hibernate, and MySQL.

## Project Structure

```text
Exercise1_SpringDataJPAQuickExample/
├── pom.xml                                          # Maven config with Spring Boot JPA and MySQL dependencies
├── src/
│   └── main/
│       ├── java/com/cognizant/ormlearn/
│       │   ├── OrmLearnApplication.java             # Main application bootstrapper with verification logging
│       │   ├── model/
│       │   │   └── Country.java                     # JPA Entity class representing 'country' table
│       │   ├── repository/
│       │   │   └── CountryRepository.java           # JpaRepository interface for Country
│       │   └── service/
│       │       └── CountryService.java              # Service providing transactional database access methods
│       └── resources/
│           └── application.properties               # Log levels, console patterns, and database connections
└── README.md
```

## How to Run

### 1. Database Schema Initialization
Ensure MySQL is running and execute:
```sql
CREATE SCHEMA ormlearn;
USE ormlearn;
CREATE TABLE country (
    co_code VARCHAR(2) PRIMARY KEY,
    co_name VARCHAR(50)
);
INSERT INTO country VALUES ('IN', 'India');
INSERT INTO country VALUES ('US', 'United States of America');
```

### 2. Execution (Command Line)
```bash
cd Exercise1_SpringDataJPAQuickExample
mvn spring-boot:run
```

### Verification Logs
Upon successful start, you should see logs displaying:
```text
Inside main
Start
countries=[Country{code='IN', name='India'}, Country{code='US', name='United States of America'}]
End
```
