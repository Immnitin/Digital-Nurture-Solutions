# Exercise 4: Creating and Configuring a Maven Project

A Maven project setup named `LibraryManagement` configured with Spring dependencies (Context, AOP, and WebMVC) and Java 1.8 compatibility.

## Project Structure

```text
Exercise4_CreatingAndConfiguringMavenProject/
├── pom.xml                                          # Maven config with Spring dependencies & compiler config
└── README.md
```

## Maven Setup Details

### 1. Java 1.8 Configuration
The project is configured to target Java version 1.8 using both project properties and the `maven-compiler-plugin`:
```xml
<properties>
    <maven.compiler.source>1.8</maven.compiler.source>
    <maven.compiler.target>1.8</maven.compiler.target>
</properties>
```

### 2. Spring Dependencies Added
- `spring-context`: Core Spring Framework container capabilities.
- `spring-aop`: Aspect-Oriented Programming support.
- `spring-webmvc`: Web MVC framework implementation.
