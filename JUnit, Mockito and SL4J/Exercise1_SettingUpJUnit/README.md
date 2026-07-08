# Exercise 1: Setting Up JUnit

Maven Java project configured with JUnit 4.13.2 for writing unit tests.

## Project Structure

```
Exercise1_SettingUpJUnit/
├── pom.xml                                          # Maven config with JUnit dependency
├── src/
│   ├── main/java/com/cognizant/junit/
│   │   └── Calculator.java                        # Sample class under test
│   └── test/java/com/cognizant/junit/
│       └── CalculatorTest.java                    # JUnit test class
└── README.md
```

## JUnit Dependency (pom.xml)

```xml
<dependency>
    <groupId>junit</groupId>
    <artifactId>junit</artifactId>
    <version>4.13.2</version>
    <scope>test</scope>
</dependency>
```

## Test Class

`CalculatorTest.java` demonstrates:
- `@Before` — setup method run before each test
- `@Test` — individual test methods
- `assertEquals()` — verify expected vs actual values
- `@Test(expected = ...)` — verify exception handling

## How to Run Tests

### Using Maven (command line)

```bash
cd Exercise1_SettingUpJUnit
mvn test
```

### Using IntelliJ IDEA

1. Open the project folder (`Exercise1_SettingUpJUnit`)
2. IntelliJ will detect `pom.xml` and import as a Maven project
3. Right-click `CalculatorTest.java` → **Run 'CalculatorTest'**

### Using Eclipse

1. **File → Import → Maven → Existing Maven Projects**
2. Select the `Exercise1_SettingUpJUnit` folder
3. Right-click `CalculatorTest.java` → **Run As → JUnit Test**

## Expected Output

```
Tests run: 5, Failures: 0, Errors: 0, Skipped: 0
```
