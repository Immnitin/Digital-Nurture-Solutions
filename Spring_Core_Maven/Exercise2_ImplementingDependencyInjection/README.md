# Exercise 2: Implementing Dependency Injection

Maven Java project demonstrating dependency injection (DI) using Spring IoC container configured via XML.

## Project Structure

```text
Exercise2_ImplementingDependencyInjection/
├── pom.xml                                          # Maven config with Spring context dependency
├── src/
│   └── main/
│       ├── java/com/library/
│       │   ├── LibraryManagementApplication.java    # Main runner class loading context
│       │   ├── repository/
│       │   │   └── BookRepository.java              # Repository bean class
│       │   └── service/
│       │       └── BookService.java                 # Service bean class with setter-based DI
│       └── resources/
│           └── applicationContext.xml               # XML Configuration wiring BookRepository to BookService
└── README.md
```

## How to Run

### Using Maven (command line)

```bash
cd Exercise2_ImplementingDependencyInjection
mvn compile exec:java
```

### Expected Output

```text
BookService: Managing books...
BookRepository: Executing repository operations...
```
