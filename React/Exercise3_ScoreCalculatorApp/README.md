# Exercise 3: Functional Components & Style Application

A React application named `scorecalculatorapp` implementing a custom function component (`CalculateScore`) that accepts student props (`name`, `school`, `total`, `goal`), calculates the average percentage score, and applies custom stylesheet formatting.

## Project Structure

```text
Exercise3_ScoreCalculatorApp/
├── scorecalculatorapp/
│   ├── package.json                                 # Project configurations
│   ├── public/
│   │   └── index.html                               # HTML framework entry
│   └── src/
│       ├── Components/
│       │   └── CalculateScore.js                    # CalculateScore function component
│       ├── Stylesheets/
│       │   └── mystyle.css                          # Custom stylesheet rules
│       ├── App.css                                  # Parent App styling
│       ├── App.js                                   # Main parent component invoking child with props
│       ├── index.css                                # Global styles
│       └── index.js                                 # Main script mounting App
└── README.md
```

---

## SME Theory & Concepts

### 1. Functional Components
A functional component is a plain JavaScript function that returns React elements (JSX). They are the modern standard for writing React components due to their simplicity and readability.

### 2. State & Hooks in Functional Components
With the introduction of **React Hooks** in React 16.8 (such as `useState` and `useEffect`), functional components can manage local state and subscribe to lifecycle hooks, matching all capabilities previously restricted to Class Components.

### 3. CSS in React (Applying Styles)
We apply styles to elements in React in a few key ways:
* **External CSS (Used in this Lab)**:
  Importing standard `.css` files into components (e.g. `import '../Stylesheets/mystyle.css'`) and assigning classes to JSX tags using the **`className`** attribute (since `class` is a reserved keyword in JavaScript).
* **Inline Styling**:
  Passing style properties as a JavaScript object (e.g. `<div style={{ color: 'blue', fontSize: '14px' }}>`). Note that CSS properties are camelCased (e.g., `fontSize` instead of `font-size`).

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd scorecalculatorapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser.
