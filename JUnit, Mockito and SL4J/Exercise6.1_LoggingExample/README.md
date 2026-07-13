# Exercise 6.1: Logging Error Messages and Warning Levels using SLF4J

Maven Java application that demonstrates logging messages at the `ERROR` and `WARN` levels using SLF4J (Simple Logging Facade for Java) and the Logback implementation.

## Project Structure

```text
Exercise6.1_LoggingExample/
├── pom.xml                                          # Maven config with SLF4J & Logback dependencies
├── src/
│   └── main/java/com/cognizant/logging/
│       └── LoggingExample.java                      # Java application demonstrating SLF4J logging
└── README.md
```

## How to Run

### Using Maven (command line)

```bash
cd Exercise6.1_LoggingExample
mvn compile exec:java
```

### Expected Output

```text
[main] ERROR com.cognizant.logging.LoggingExample - This is an error message
[main] WARN com.cognizant.logging.LoggingExample - This is a warning message
```
