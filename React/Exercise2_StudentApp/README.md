# Exercise 2: React Components & Student Management Portal

A React application named `StudentApp` implementing multiple custom class components (`Home`, `About`, and `Contact`) rendered together inside the main `App` component.

## Project Structure

```text
Exercise2_StudentApp/
├── StudentApp/
│   ├── package.json                                 # Project dependencies and script runner
│   ├── public/
│   │   └── index.html                               # Main entry HTML
│   └── src/
│       ├── Components/
│       │   ├── About.js                             # About class component
│       │   ├── Contact.js                           # Contact class component
│       │   └── Home.js                              # Home class component
│       ├── App.css                                  # Stylesheet for layout
│       ├── App.js                                   # Parent component mounting child views
│       ├── index.css                                # Global styles
│       └── index.js                                 # Main script mounting App onto root node
└── README.md
```

---

## SME Theory & Concepts

### 1. React Components
Components are the core building blocks of a React application. They are independent, reusable pieces of UI that describe how a portion of the screen should be rendered. 

---

### 2. Differences: Components vs. JavaScript Functions
* **JavaScript Functions**:
  - Accept arbitrary inputs (arguments) and return any value (objects, numbers, strings, etc.).
  - Executed sequentially when called.
* **React Components**:
  - Specifically take an input object called `props` (properties) and must return React Elements (typically JSX markup representing UI).
  - Can manage private state and hook into component lifecycle phases.
  - Declared with a Capitalized name (e.g. `<Home />`).

---

### 3. Types of Components

#### A. Class Components
* **Definition**: ES6 classes extending `React.Component`.
* **State Management**: Historically the only way to manage local component state (`this.state`) and lifecycle methods (like `componentDidMount`).
* **Example**:
  ```javascript
  class Home extends React.Component {
      render() {
          return <h3>Welcome!</h3>;
      }
  }
  ```

#### B. Function Components
* **Definition**: Simple JavaScript functions that return JSX.
* **State Management**: Now fully featured since React 16.8 using **React Hooks** (e.g. `useState`, `useEffect`).
* **Example**:
  ```javascript
  function Home() {
      return <h3>Welcome!</h3>;
  }
  ```

---

### 4. Component constructor & `render()` Function
* **Component Constructor**:
  - The `constructor()` is called before a class component is mounted.
  - Used to initialize local state (`this.state = ...`) and bind event handler methods to the class instance (`this.handleClick = this.handleClick.bind(this)`).
  - **Must** call `super(props)` first to ensure proper initialization of parent class functionality.
* **`render()` Function**:
  - A mandatory method in class components.
  - It is pure (meaning it does not modify component state, returns the same output for same inputs, and does not interact directly with the browser).
  - Returns the JSX representation of the component UI.

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd StudentApp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser.
