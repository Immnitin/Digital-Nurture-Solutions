# Exercise 9: ES6 Features & Cricket Application

A React application named `cricketapp` demonstrating ES6 features like Array mapping, filtering with arrow functions, array destructuring, and spread operator merging, rendered conditionally based on a `flag` variable.

## Project Structure

```text
Exercise9_CricketApp/
├── cricketapp/
│   ├── package.json                                 # Project dependencies and script runner
│   ├── public/
│   │   └── index.html                               # HTML framework entry
│   └── src/
│       ├── Components/
│       │   ├── IndianPlayers.js                     # Component displaying destructured and merged lists
│       │   └── ListofPlayers.js                     # Component displaying player lists mapping and filtering
│       ├── App.css                                  # Page layout styling
│       ├── App.js                                   # Parent app managing the conditional render flag state
│       ├── index.css                                # Global styles
│       └── index.js                                 # Main script mounting App
└── README.md
```

---

## ES6 Features & Theory Explanations

### 1. Key Features of ES6 (ECMAScript 2015)
ES6 introduced major improvements to JavaScript syntax and capabilities, including:
* Block-scoped variable bindings (`let`, `const`).
* Arrow functions (`() => {}`).
* Classes and class inheritance.
* Template literals (string interpolation using backticks).
* Destructuring assignments for arrays and objects.
* Spread and rest operators (`...`).
* New collections like `Set` and `Map`.

---

### 2. Variable Declarations: `let` vs `var` vs `const`
* **`let`**:
  - Block-scoped: Restricted to the immediate block `{}` they are defined in.
  - Cannot be re-declared within the same scope.
  - Not hoisted with initialization (remains in the "Temporal Dead Zone" until execution reaches the definition).
* **`var`**:
  - Function-scoped: Accessible anywhere within the declaring function, regardless of block boundaries.
  - Can be re-declared and is hoisted.
* **`const`**:
  - Block-scoped like `let`.
  - Immutable binding: Must be initialized at declaration and cannot be reassigned. However, properties of objects/elements inside arrays declared with `const` can still be mutated.

---

### 3. ES6 Class Fundamentals & Inheritance
* **Classes**: Syntactic sugar over JavaScript's existing prototype-based inheritance.
  ```javascript
  class Player {
      constructor(name) {
          this.name = name;
      }
      play() {
          console.log(this.name + " is playing");
      }
  }
  ```
* **Inheritance**: Subclasses inherit methods and properties from parent classes using the `extends` keyword and the `super()` method inside constructor definitions.
  ```javascript
  class Batter extends Player {
      constructor(name, average) {
          super(name); // Call parent class constructor
          this.average = average;
      }
  }
  ```

---

### 4. ES6 Arrow Functions
Arrow functions provide a shorter syntax for writing function expressions and **do not** bind their own `this` context (they inherit `this` lexically from the enclosing scope).
```javascript
// ES5
var scoreFilter = players.filter(function(player) {
    return player.score >= 70;
});

// ES6 Arrow Function
const scoreFilter = players.filter(player => player.score >= 70);
```

---

### 5. Collections: `Set` and `Map`
* **`Set`**: A collection of unique values. Duplicate values are automatically discarded.
  ```javascript
  const uniqueNumbers = new Set([1, 2, 2, 3]); // {1, 2, 3}
  ```
* **`Map`**: A collection of key-value pairs where keys can be of any data type (objects, functions, or primitives).
  ```javascript
  const userRoles = new Map();
  userRoles.set('Sachin', 'Admin');
  ```

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd cricketapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser. Use the toggle button on the screen to switch between the two views (`Flag = true` vs `Flag = false`).
