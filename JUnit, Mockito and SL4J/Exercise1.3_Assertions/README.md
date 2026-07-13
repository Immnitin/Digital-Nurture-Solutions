# Exercise 3: Assertions in JUnit

Maven Java project configured with JUnit 4.13.2 for validating test results using various JUnit assertions.

## Project Structure

```
Exercise3_Assertions/
├── pom.xml                                          # Maven config with JUnit dependency
├── src/
│   └── test/java/com/cognizant/junit/
│       └── AssertionsTest.java                      # JUnit test class with assertions
└── README.md
```

## JUnit Assertions Demonstrated

`AssertionsTest.java` demonstrates the following JUnit assertion methods:
- `assertEquals(expected, actual)` — Verifies that two values are equal.
- `assertTrue(condition)` — Verifies that a condition is true.
- `assertFalse(condition)` — Verifies that a condition is false.
- `assertNull(object)` — Verifies that an object reference is null.
- `assertNotNull(object)` — Verifies that an object reference is not null.

## How to Run Tests

### Using Maven (command line)

```bash
cd Exercise3_Assertions
mvn test
```

### Using IntelliJ IDEA

1. Open the project folder (`Exercise3_Assertions`)
2. IntelliJ will detect `pom.xml` and import as a Maven project
3. Right-click `AssertionsTest.java` → **Run 'AssertionsTest'**

### Using Eclipse

1. **File → Import → Maven → Existing Maven Projects**
2. Select the `Exercise3_Assertions` folder
3. Right-click `AssertionsTest.java` → **Run As → JUnit Test**

## Expected Output

```
Tests run: 1, Failures: 0, Errors: 0, Skipped: 0
```
