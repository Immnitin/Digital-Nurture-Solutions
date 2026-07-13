# Exercise 3.2: Verifying Interactions using Mockito

Maven Java project configured with JUnit Jupiter (JUnit 5) and Mockito for verifying that dependency methods are called with expected parameters.

## Project Structure

```text
Exercise3.2_VerifyingInteractions/
├── pom.xml                                          # Maven config with Mockito & JUnit 5 dependencies
├── src/
│   ├── main/java/com/cognizant/mockito/
│   │   ├── ExternalApi.java                         # Interface representing external API
│   │   └── MyService.java                           # Service containing business logic depending on ExternalApi
│   └── test/java/com/cognizant/mockito/
│       └── MyServiceTest.java                       # Mockito test case verifying interactions
└── README.md
```

## How to Run Tests

### Using Maven (command line)

```bash
cd Exercise3.2_VerifyingInteractions
mvn test
```

### Using IntelliJ IDEA

1. Open the project folder (`Exercise3.2_VerifyingInteractions`)
2. IntelliJ will detect `pom.xml` and import it as a Maven project
3. Right-click `MyServiceTest.java` → **Run 'MyServiceTest'**

### Using Eclipse

1. **File → Import → Maven → Existing Maven Projects**
2. Select the `Exercise3.2_VerifyingInteractions` folder
3. Right-click `MyServiceTest.java` → **Run As → JUnit Test**
