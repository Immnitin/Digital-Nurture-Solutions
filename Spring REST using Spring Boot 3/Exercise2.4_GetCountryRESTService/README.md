# Exercise 2.4: REST - Get country based on country code

A Spring Boot 3 RESTful web service exposing endpoints to retrieve specific country details case-insensitively based on a path variable country code.

## Project Structure

```text
Exercise2.4_GetCountryRESTService/
├── pom.xml                                          # Maven project configuration
├── src/
│   ├── main/
│   │   ├── java/com/cognizant/springlearn/
│   │   │   ├── Country.java                         # Country POJO model
│   │   │   ├── controller/
│   │   │   │   └── CountryController.java           # Controller exposing /countries/{code}
│   │   │   ├── service/
│   │   │   │   └── CountryService.java              # Service class querying list from context
│   │   │   └── SpringLearnApplication.java          # Bootstrapper main class
│   │   └── resources/
│   │       ├── country.xml                          # XML defining ArrayList of countries
│   │       └── application.properties               # Configures server port & log levels
│   └── test/java/com/cognizant/springlearn/
│       └── SpringLearnApplicationTests.java         # Test harness
└── README.md
```

## Key Aspects Implemented

### 1. Endpoint Routing & `@PathVariable`
The `CountryController` exposes:
* `@GetMapping({"/countries/{code}", "/country/{code}"})`
Spring extracts the dynamic `{code}` segment from the request URL and maps it directly to the method parameter using `@PathVariable("code") String code`.

### 2. Service Implementation & Case-Insensitive Matching
The `CountryService` retrieves the `countryList` bean from `country.xml` and performs case-insensitive stream mapping:
```java
return countries.stream()
        .filter(country -> country.getCode().equalsIgnoreCase(code))
        .findFirst()
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Country not found with code: " + code));
```
This enables both `http://localhost:8083/country/in` and `http://localhost:8083/countries/IN` to return matching JSON successfully.

---

## How to Run

### Command Line
```bash
cd Exercise2.4_GetCountryRESTService
mvn spring-boot:run
```

Once running, try accessing:
* `http://localhost:8083/country/in`
* `http://localhost:8083/countries/US`
