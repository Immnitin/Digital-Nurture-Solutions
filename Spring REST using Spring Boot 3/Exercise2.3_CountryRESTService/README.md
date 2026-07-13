# Exercise 2.3: REST - Country Web Service

A Spring Boot 3 RESTful web service exposing a `/country` endpoint returning the country details of India loaded from a Spring XML configuration file on port `8083`.

## Project Structure

```text
Exercise2.3_CountryRESTService/
├── pom.xml                                          # Maven project configuration
├── src/
│   ├── main/
│   │   ├── java/com/cognizant/springlearn/
│   │   │   ├── Country.java                         # Country model POJO
│   │   │   ├── controller/
│   │   │   │   └── CountryController.java           # REST controller exposing /country
│   │   │   └── SpringLearnApplication.java          # Spring Boot main runner
│   │   └── resources/
│   │       ├── country.xml                          # XML defining the 'country' bean
│   │       └── application.properties               # Configures server port & logging
│   └── test/java/com/cognizant/springlearn/
│       └── SpringLearnApplicationTests.java         # Test harness
└── README.md
```

---

## SME Explanations

### 1. What happens in the controller method?
When a client hits `GET http://localhost:8083/country`:
1. Spring's **DispatcherServlet** catches the request and routes it to `CountryController.getCountryIndia()`.
2. Inside `getCountryIndia()`, a new `ClassPathXmlApplicationContext` is loaded using `country.xml`.
3. The method retrieves the configured `country` bean (which was instantiated with `code="IN"` and `name="India"`) from the XML application context.
4. The method returns the `Country` object directly.

---

### 2. How is the bean converted into a JSON response?
* The `CountryController` class is annotated with **`@RestController`** (which combines `@Controller` and `@ResponseBody`).
* The **`@ResponseBody`** annotation signals to Spring MVC that the returned object should be serialized directly into the HTTP response body rather than resolving to an HTML view.
* Because the Jackson library (`jackson-databind`) is present on the classpath by default via `spring-boot-starter-web`, Spring MVC registers a **`MappingJackson2HttpMessageConverter`**.
* This converter automatically serializes the returned Java POJO (`Country` instance) into a JSON representation using the object's getter methods (`getCode()` and `getName()`), resulting in:
  ```json
  {
    "code": "IN",
    "name": "India"
  }
  ```

---

### 3. HTTP Response Headers Details

#### In Chrome Developer Tools (Network Tab)
* **`Status Code`**: `200 OK`
* **`Content-Type`**: `application/json` (Indicates the response body is formatted as JSON).
* **`Transfer-Encoding`**: `chunked` (Indicates the response is sent in dynamic chunks rather than a pre-calculated Content-Length).
* **`Date`**: The timestamp when the server responded.
* **`Connection`**: `keep-alive`

#### In Postman (Headers Tab)
* **`Content-Type`**: `application/json`
* **`Transfer-Encoding`**: `chunked`
* **`Date`**: `<Timestamp>`
* **`Keep-Alive`**: `timeout=60`
* **`Connection`**: `keep-alive`

---

## How to Run

### Command Line
```bash
cd Exercise2.3_CountryRESTService
mvn spring-boot:run
```

Once running, access the endpoint at `http://localhost:8083/country`.
