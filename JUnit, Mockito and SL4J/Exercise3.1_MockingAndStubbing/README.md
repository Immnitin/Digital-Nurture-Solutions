# Exercise 2.1: Mocking and Stubbing using Mockito

Maven Java project configured with JUnit Jupiter (JUnit 5) and Mockito for mocking external API dependencies and stubbing method behaviors.

## Project Structure

```text
Exercise2.1_MockingAndStubbing/
├── pom.xml                                          # Maven config with Mockito & JUnit 5 dependencies
├── src/
│   ├── main/java/com/cognizant/mockito/
│   │   ├── ExternalApi.java                         # Interface representing external API
│   │   └── MyService.java                           # Service containing business logic depending on ExternalApi
│   └── test/java/com/cognizant/mockito/
│       └── MyServiceTest.java                       # Mockito test case implementing mocking and stubbing
└── README.md
```

## How to Run Tests

### Using Maven (command line)

```bash
cd Exercise2.1_MockingAndStubbing
mvn test
```

### Using IntelliJ IDEA

1. Open the project folder (`Exercise2.1_MockingAndStubbing`)
2. IntelliJ will detect `pom.xml` and import it as a Maven project
3. Right-click `MyServiceTest.java` → **Run 'MyServiceTest'**

### Using Eclipse

1. **File → Import → Maven → Existing Maven Projects**
2. Select the `Exercise2.1_MockingAndStubbing` folder
3. Right-click `MyServiceTest.java` → **Run As → JUnit Test**
