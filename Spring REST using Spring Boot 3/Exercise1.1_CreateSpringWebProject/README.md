# Exercise 1.1: Create a Spring Web Project using Maven

A Spring Boot 3 Web application created with dependencies on Spring Web and Spring Boot DevTools.

## Project Structure

```text
Exercise1.1_CreateSpringWebProject/
├── pom.xml                                          # Maven project configuration
├── src/
│   ├── main/
│   │   ├── java/com/cognizant/springlearn/
│   │   │   └── SpringLearnApplication.java          # Bootstrapper / entry point
│   │   └── resources/
│   │       └── application.properties               # Configuration properties
│   └── test/java/com/cognizant/springlearn/
│       └── SpringLearnApplicationTests.java         # Test bootstrap file
└── README.md
```

---

## SME Walkthrough & Concepts

### 1. Folder Structure Overview
* **`src/main/java`**: The root directory containing the Java source code (`.java` files) organized by packages. This is where your controller, service, repository, and model classes reside.
* **`src/main/resources`**: Contains non-Java configuration files and static resources. Key files include:
  - `application.properties` (or `application.yml`): The primary configuration file for database connections, logging levels, server ports, and bean configurations.
  - `static/`: Contains static web files (HTML, CSS, JS, images).
  - `templates/`: Used for server-side HTML template engines like Thymeleaf.
* **`src/test/java`**: Houses unit tests and integration tests (`*Test.java`). These classes mirror the package layout of `src/main/java`.

---

### 2. Class Walkthrough: `SpringLearnApplication.java`
```java
package com.cognizant.springlearn;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SpringLearnApplication {

    private static final Logger LOGGER = LoggerFactory.getLogger(SpringLearnApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(SpringLearnApplication.class, args);
        LOGGER.info("Inside main");
    }
}
```

* **`main()` method**: The standard entry point of the Java Virtual Machine (JVM).
* **`SpringApplication.run(SpringLearnApplication.class, args)`**: Bootstraps the application. It:
  1. Creates an ApplicationContext instance (container).
  2. Scans the classpath for components (beans).
  3. Registers beans, resolves dependencies, and launches an embedded server (e.g. Tomcat) on port 8080.

---

### 3. Purpose of `@SpringBootApplication` Annotation
The `@SpringBootApplication` annotation is a convenience annotation that combines three essential annotations:
1. **`@SpringBootConfiguration`**: Denotes this class as a source of bean definitions for the application context.
2. **`@EnableAutoConfiguration`**: Tells Spring Boot to automatically configure beans based on jar dependencies added to the classpath (e.g., configuring Tomcat and MVC settings because `spring-boot-starter-web` is present).
3. **`@ComponentScan`**: Tells Spring Boot to scan the package of the current class (`com.cognizant.springlearn`) and all its subpackages to find and register stereotypic beans (`@Component`, `@Controller`, `@Service`, `@Repository`).

---

### 4. Maven `pom.xml` Walkthrough
* **Parent POM (`<parent>`)**:
  Inheriting from `spring-boot-starter-parent` configures default plugin behaviors, resource filtering, and dependency management (meaning you don't need to specify version tags for standard Spring Boot dependencies).
* **Dependencies**:
  - `spring-boot-starter-web`: Pulls in spring-web, spring-webmvc, and embeds Apache Tomcat as the server.
  - `spring-boot-devtools`: Enables fast reload, automatic restarts, and cache-clearing configurations during active development.
  - `spring-boot-starter-test`: Pulls in libraries like JUnit Jupiter, AssertJ, Mockito, and Hamcrest.
* **Maven Compiler Configuration**:
  Configures Java compiler source and target version parameters (e.g., Java 17).
* **Spring Boot Maven Plugin (`spring-boot-maven-plugin`)**:
  Enables compiling, running, and packaging the application as an executable FAT JAR containing all required libraries.

---

## How to Run

### Command Line
```bash
cd Exercise1.1_CreateSpringWebProject
mvn spring-boot:run
```

### Expected Output Logs
```text
Inside main
```
