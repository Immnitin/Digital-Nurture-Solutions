# Exercise 2.2: Hello World RESTful Web Service

A Spring Boot 3 RESTful web service exposing a `/hello` endpoint returning a plaintext "Hello World!!" response on port `8083`.

## Project Structure

```text
Exercise2.2_HelloWorldRESTService/
├── pom.xml                                          # Maven project configuration
├── src/
│   ├── main/
│   │   ├── java/com/cognizant/springlearn/
│   │   │   ├── controller/
│   │   │   │   └── HelloController.java             # REST controller exposing /hello
│   │   │   └── SpringLearnApplication.java          # Spring Boot main class
│   │   └── resources/
│   │       └── application.properties               # Configures port 8083 and logging
│   └── test/java/com/cognizant/springlearn/
│       └── SpringLearnApplicationTests.java         # Context loading test
└── README.md
```

---

## SME Details & Explanations: HTTP Header Details

When you request `http://localhost:8083/hello` via Chrome Developer Tools or Postman, the HTTP response includes metadata inside the **HTTP Headers**. Here is a detailed breakdown of what is received:

### 1. In Chrome Developer Tools (Network Tab)
To inspect the headers in Chrome:
1. Open the browser and press `F12` (or right-click → **Inspect**) to open Developer Tools.
2. Navigate to the **Network** tab.
3. Visit `http://localhost:8083/hello`.
4. Click on the `hello` request in the list.
5. In the details panel on the right, view the **Headers** tab.

**Response Headers details displayed:**
* **`Status Code`**: `200 OK` (Indicates the request succeeded).
* **`Content-Type`**: `text/plain;charset=UTF-8` (Indicates that the body is returned as a plain text string encoded in UTF-8, which matches our `String` return type).
* **`Content-Length`**: `13` (The string `"Hello World!!"` contains exactly 13 characters/bytes).
* **`Date`**: The timestamp of the response generation (e.g., `Mon, 13 Jul 2026 15:15:00 GMT`).
* **`Keep-Alive`** / **`Connection`**: `keep-alive` (Indicates the persistent connection remains open for subsequent requests).

---

### 2. In Postman (Headers Tab)
To inspect the headers in Postman:
1. Enter `http://localhost:8083/hello` as a `GET` request and click **Send**.
2. Scroll to the response pane at the bottom.
3. Click on the **Headers** tab (next to *Body*, *Cookies*, and *Test Results*).

**Headers displayed in Postman:**
* **`Content-Type`**: `text/plain;charset=UTF-8`
* **`Content-Length`**: `13`
* **`Date`**: `<Timestamp>`
* **`Keep-Alive`**: `timeout=60`
* **`Connection`**: `keep-alive`

---

## How to Run

### Command Line
```bash
cd Exercise2.2_HelloWorldRESTService
mvn spring-boot:run
```

Once running, access the endpoint at `http://localhost:8083/hello`.

### Expected Console Output
Upon hitting the endpoint, you should see the start and end log statements in the application output:
```text
2026-07-13T15:16:00.123+05:30  INFO 12345 --- [nio-8083-exec-1] c.c.s.controller.HelloController        : sayHello() method execution started.
2026-07-13T15:16:00.124+05:30  INFO 12345 --- [nio-8083-exec-1] c.c.s.controller.HelloController        : sayHello() method execution ended.
```
