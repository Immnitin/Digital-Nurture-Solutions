# Exercise 5.4: Create Authentication Service that Returns JWT

A Spring Boot 3 web application implementing a stateless JSON Web Token (JWT) authentication service running on port `8090`.

## Project Structure

```text
Exercise5.4_JWTAuthentication/
├── pom.xml                                          # Maven project configuration with security and JWT dependencies
├── src/
│   ├── main/
│   │   ├── java/com/cognizant/springlearn/
│   │   │   ├── controller/
│   │   │   │   └── AuthController.java              # REST controller decoding basic credentials and returning JWT
│   │   │   ├── security/
│   │   │   │   └── SecurityConfig.java              # Spring Security configuration
│   │   │   └── SpringLearnApplication.java          # Bootstrapper main runner
│   │   └── resources/
│   │       └── application.properties               # Configures port 8090 and log levels
│   └── test/java/com/cognizant/springlearn/
│       └── SpringLearnApplicationTests.java         # Test harness
└── README.md
```

---

## Detailed Implementation Breakdown

### 1. Spring Security Configuration (`SecurityConfig.java`)
We disable CSRF (standard practice for stateless REST APIs) and authorize anonymous access to `/authenticate` using:
```java
http
    .csrf(csrf -> csrf.disable())
    .authorizeHttpRequests(auth -> auth
        .requestMatchers("/authenticate").permitAll()
        .anyRequest().authenticated()
    );
```

---

### 2. Reading and Decoding the Authorization Header (`AuthController.java`)
HTTP Basic Authentication credentials (passed via curl `-u user:pwd`) arrive in the HTTP request as a header:
`Authorization: Basic dXNlcjpwd2Q=`

The controller extracts the Base64 portion, decodes it, and splits it into `username` and `password` fields:
```java
String base64Credentials = authHeader.substring("Basic ".length()).trim();
byte[] decodedBytes = Base64.getDecoder().decode(base64Credentials);
String credentials = new String(decodedBytes);
String[] values = credentials.split(":", 2);
String username = values[0];
String password = values[1];
```

---

### 3. JWT Token Generation
Using the `java-jwt` library by Auth0, a cryptographically signed token is generated using the HMAC256 algorithm with a secret key:
```java
String token = JWT.create()
        .withSubject(username)
        .withIssuedAt(new Date())
        .withExpiresAt(new Date(System.currentTimeMillis() + 3600000)) // 1 hour expiry
        .sign(Algorithm.HMAC256(SECRET_KEY));
```

The server returns the JSON object:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9..."
}
```

---

## How to Run

### 1. Start the Application
```bash
cd Exercise5.4_JWTAuthentication
mvn spring-boot:run
```

### 2. Test using curl
Execute the following curl command in a terminal:
```bash
curl -s -u user:pwd http://localhost:8090/authenticate
```

### Expected JSON Response
```json
{"token":"eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyIiwiaWF0IjoxNTcwMzc5NDc0LCJleHAiOjE1NzAzODA2NzR9..."}
```
