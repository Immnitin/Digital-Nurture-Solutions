# Exercise 10: JSX Syntax, Elements, and Inline Styling

A React application named `officespacerentalapp` using JSX to declare heading elements, dynamic attribute assignments, object representation, loop mapping, and conditional color inline styling based on rent limits.

## Project Structure

```text
Exercise10_OfficeSpaceRentalApp/
├── officespacerentalapp/
│   ├── package.json                                 # Project dependencies and npm commands
│   ├── public/
│   │   ├── index.html                               # Base HTML skeleton page
│   │   └── office.png                               # Mock office image asset
│   └── src/
│       ├── App.css                                  # Dashboard cards grid layout
│       ├── App.js                                   # Main React app compiling dynamic JSX elements
│       ├── App.test.js                              # Initial render test validation
│       ├── index.css                                # Baseline layout styling
│       └── index.js                                 # Main script mounting App
└── README.md
```

---

## SME Theory & Concepts

### 1. Define JSX
**JSX** (JavaScript XML) is a syntax extension for JavaScript used with React. It allows developers to write HTML-like structures directly inside JavaScript code, making UI definitions highly visual and structured.

---

### 2. ECMA Script
**ECMAScript** is the standardized specification of JavaScript managed by Ecma International (under ECMA-262). ES6 (ECMAScript 2015) introduced key features like arrow functions, classes, template literals, let/const, destructuring, and modules that form the backbone of modern React applications.

---

### 3. `React.createElement()`
Under the hood, browsers do not understand JSX. During build compilation (using tools like Babel), JSX code is transformed into standard JavaScript calls using `React.createElement()`.
* **Example**:
  ```javascript
  // JSX Syntax
  const element = <h1 className="title">Hello World</h1>;

  // Compiled JavaScript Output
  const element = React.createElement(
      'h1',
      { className: 'title' },
      'Hello World'
  );
  ```

---

### 4. Creating React Nodes with JSX & Rendering to DOM
* **Creating Nodes**: Simply write tags directly. Attributes are defined using camelCase (e.g. `className` instead of `class`, `tabIndex` instead of `tabindex`).
* **Rendering to DOM**: React uses `ReactDOM.createRoot()` to identify a target element in the HTML DOM (usually `<div id="root"></div>`) and runs `.render(<App />)` to swap/update the real browser DOM elements dynamically.

---

### 5. Using JavaScript Expressions in JSX
JavaScript expressions can be embedded directly within JSX by wrapping them inside **curly braces `{}`**. This includes executing variables, operations, helper functions, and array map loops.
* **Example**:
  ```jsx
  <p>Total Rent: {rent + taxes}</p>
  ```

---

### 6. Using Inline CSS in JSX
In JSX, inline styles are passed as JavaScript objects rather than raw strings. Property names must be written in camelCase format (e.g. `backgroundColor` instead of `background-color`).
* **Example**:
  ```jsx
  <span style={{ color: rent >= 60000 ? 'green' : 'red' }}>
      Rs. {rent}
  </span>
  ```

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd officespacerentalapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser.
