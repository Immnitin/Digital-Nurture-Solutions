# Exercise 5: Styling Components using CSS Modules and Inline Styles

A React application named `cohort-app` displaying academy cohort details using a hybrid styling approach: CSS Modules for structural box layouts and inline CSS for dynamic theme properties based on status.

## Project Structure

```text
Exercise5_CohortDetails/
├── cohort-app/
│   ├── package.json                                 # Project package configuration
│   ├── public/
│   │   └── index.html                               # Landing HTML page
│   └── src/
│       ├── App.css                                  # Dashboard viewport layout
│       ├── App.js                                   # Main view feeding cohort data
│       ├── index.css                                # Global background properties
│       ├── index.js                                 # Main script mounting App
│       ├── CohortDetails.js                         # Details card implementing dynamic inline styling
│       └── CohortDetails.module.css                 # CSS Module defining local box properties and tags
└── README.md
```

---

## Technical Details

### 1. CSS Modules
CSS Modules allow you to write standard CSS classes that are scoped locally to the component importing them, avoiding global stylesheet conflicts.
* **Imports**: `import styles from './CohortDetails.module.css';`
* **Application**: `<div className={styles.box}>`
* **Scoping**: At compilation, class `.box` is compiled into a unique identifier (e.g., `_CohortDetails_module__box_a8b9c`) in the DOM to prevent styling leaks.

---

### 2. Tag Selectors in Modules
When styling basic HTML tags inside a CSS module (e.g., `dt { font-weight: 500; }`), the styles are scoped locally to the component. Only `<dt>` elements rendered within `CohortDetails.js` will receive the updated weight.

---

### 3. Dynamic Inline Styles
For dynamic styles based on program logic or state (like matching Status to text colors), inline JavaScript styles are preferred:
```javascript
const headingStyle = {
    color: status === 'ongoing' ? 'green' : 'blue'
};
```
This is assigned via the `style` attribute in JSX:
`<h3 style={headingStyle}>{name}</h3>`

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd cohort-app
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser.
