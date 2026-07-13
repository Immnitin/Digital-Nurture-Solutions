# Exercise 1: Configuring a Basic Spring Application

Maven Java project configured with a classic XML-based Spring Application Context for dependency injection.

## Project Structure

```text
Exercise1_ConfiguringBasicSpringApplication/
├── pom.xml                                          # Maven config with spring-context dependency
├── src/
│   └── main/
│       ├── java/com/library/
│       │   ├── MainApplication.java                 # Main runner that loads the context and executes methods
│       │   ├── repository/
│       │   │   └── BookRepository.java              # Repository class
│       │   └── service/
│       │   │   └── BookService.java                 # Service class with setter dependency injection
│       └── resources/
│           └── applicationContext.xml               # Spring XML configuration file defining the beans
└── README.md
```

## How to Run

### Using Maven (command line)

```bash
cd Exercise1_ConfiguringBasicSpringApplication
mvn compile exec:java
```

### Expected Output

```text
BookService: Managing books...
BookRepository: Executing repository operations...
```
