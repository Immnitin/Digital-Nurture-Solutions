# Exercise 1.4: Spring Core - Load Country from Spring Configuration XML

A Spring Boot 3 Web application demonstrating how to load a bean configuration from an XML definition file using Spring IoC container (`ApplicationContext`).

## Project Structure

```text
Exercise1.4_LoadCountryFromXML/
├── pom.xml                                          # Maven project configuration
├── src/
│   ├── main/
│   │   ├── java/com/cognizant/springlearn/
│   │   │   ├── Country.java                         # Country POJO with constructor and getter/setter logging
│   │   │   └── SpringLearnApplication.java          # Spring boot entry point running displayCountry()
│   │   └── resources/
│   │       ├── country.xml                          # Spring XML bean configuration file
│   │       └── application.properties               # Log configuration properties
│   └── test/java/com/cognizant/springlearn/
│       └── SpringLearnApplicationTests.java         # Context loading test
└── README.md
```

---

## SME Details & Concept Explanations

### 1. Spring XML Configuration Tags & Attributes
In `country.xml`, we configure:
```xml
<bean id="country" class="com.cognizant.springlearn.Country">
    <property name="code" value="IN" />
    <property name="name" value="India" />
</bean>
```

* **`<bean>` tag**: Declares a Java object (bean) to be managed by the Spring IoC container.
  * **`id` attribute**: A unique identifier for the bean in the container. Used to retrieve the bean using `context.getBean("id")`.
  * **`class` attribute**: The fully qualified name of the Java class to instantiate.
* **`<property>` tag**: Performs setter-based dependency injection. Spring calls the matching setter method (`set<PropertyName>`) to inject the value.
  * **`name` attribute**: The name of the field (properties) inside the target class. Spring maps `name="code"` to the `setCode()` method.
  * **`value` attribute**: The literal string value to assign to the property. Spring automatically converts strings to basic types (int, boolean, String, etc.).

---

### 2. ApplicationContext & ClassPathXmlApplicationContext
* **`ApplicationContext`**: The core interface representing the Spring IoC container. It extends `BeanFactory` and manages the lifecycle of beans, auto-wires dependencies, publishes events, and supports internationalization.
* **`ClassPathXmlApplicationContext`**: A concrete implementation of `ApplicationContext` that loads configuration details from an XML file located in the application's classpath (e.g., `src/main/resources`).

---

### 3. What exactly happens when `context.getBean()` is invoked?
When `context.getBean("country", Country.class)` is called, the Spring container executes the following:
1. **Lookup**: Scans its registry of instantiated beans to find one matching the key `"country"`.
2. **Lifecycle Check**:
   - If the bean is configured as a **Singleton** (default) and has already been instantiated, Spring returns the cached instance immediately.
   - If the bean has not yet been initialized (or has a **Prototype** scope), Spring instantiates the bean dynamically:
     - Invokes the default empty constructor (`Inside Country Constructor.` is logged).
     - Calls setter methods to inject values configured via `<property>` (`setCode()` and `setName()` logs are printed).
3. **Type Verification**: Casts the retrieved object to `Country.class` to ensure type-safety, throwing a `BeanNotOfRequiredTypeException` if the types mismatch.
4. **Return**: Passes the fully constructed and initialized object back to the caller.

---

## How to Run

### Command Line
```bash
cd Exercise1.4_LoadCountryFromXML
mvn spring-boot:run
```

### Expected Output Logs
```text
Inside Country Constructor.
Inside setCode Setter method. Setting Code to: IN
Inside setName Setter method. Setting Name to: India
Loading XML Application Context...
Inside main
Retrieving country bean from context...
Country : Country [code=IN, name=India]
```
Notice that bean instantiation and property injection (constructor and setters) happen **during the context loading phase**, before `context.getBean()` is retrieved, because the bean is a singleton by default and eagerly initialized.
