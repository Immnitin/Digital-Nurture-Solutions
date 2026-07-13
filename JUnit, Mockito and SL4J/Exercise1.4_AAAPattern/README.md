# Exercise 4: Arrange-Act-Assert (AAA) Pattern, Test Fixtures, Setup and Teardown Methods in JUnit

Maven Java project configured with JUnit 4.13.2 for organizing and managing tests using the Arrange-Act-Assert (AAA) pattern along with setup and teardown methods.

## Project Structure

```text
Exercise4_AAAPattern/
├── pom.xml                                          # Maven config with JUnit dependency
├── src/
│   ├── main/java/com/cognizant/junit/
│   │   └── ShoppingCart.java                        # ShoppingCart business logic class
│   └── test/java/com/cognizant/junit/
│       └── ShoppingCartTest.java                    # JUnit test class implementing AAA pattern & fixtures
└── README.md
```

## Key Concepts Demonstrated

### 1. Arrange-Act-Assert (AAA) Pattern
Each test method is structured in three logical phases to maintain clarity:
- **Arrange**: Set up the test conditions, variables, and state.
- **Act**: Execute the specific behavior or method under test.
- **Assert**: Verify that the actual outcome matches the expected outcome.

### 2. Setup (`@Before`) & Teardown (`@After`)
- `@Before` method (`setUp()`): Runs before each test to instantiate a fresh `ShoppingCart` object, ensuring a clean test sandbox.
- `@After` method (`tearDown()`): Runs after each test to clear items and release references, freeing up resources.

## How to Run Tests

### Using Maven (command line)

```bash
cd Exercise4_AAAPattern
mvn test
```

### Using IntelliJ IDEA

1. Open the project folder (`Exercise4_AAAPattern`)
2. IntelliJ will detect `pom.xml` and import it as a Maven project
3. Right-click `ShoppingCartTest.java` → **Run 'ShoppingCartTest'**

### Using Eclipse

1. **File → Import → Maven → Existing Maven Projects**
2. Select the `Exercise4_AAAPattern` folder
3. Right-click `ShoppingCartTest.java` → **Run As → JUnit Test**

## Expected Output

```text
Setup: Created a new ShoppingCart instance.
Teardown: Cleared and released ShoppingCart instance.
Setup: Created a new ShoppingCart instance.
Teardown: Cleared and released ShoppingCart instance.
Setup: Created a new ShoppingCart instance.
Teardown: Cleared and released ShoppingCart instance.

Tests run: 3, Failures: 0, Errors: 0, Skipped: 0
```
