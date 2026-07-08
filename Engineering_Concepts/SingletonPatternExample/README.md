# SingletonPatternExample

Demonstrates the **Singleton design pattern** using a `Logger` utility class that maintains a single instance across the application.

## Project Structure

```
SingletonPatternExample/
├── src/
│   ├── Logger.java      # Singleton Logger class
│   └── LoggerTest.java  # Test class to verify singleton behavior
└── README.md
```

## How to Run

```bash
cd SingletonPatternExample
javac src/Logger.java src/LoggerTest.java -d out
java -cp out LoggerTest
```

## Expected Output

```
Singleton test PASSED: Both references point to the same instance.
[LOG] Message from logger1
[LOG] Message from logger2
```
