# Exercise 13: Lists, Keys, and Multi-pattern Conditional Rendering

A React application named `bloggerapp` rendering custom sub-components (`BookDetails`, `BlogDetails`, and `CourseDetails`) dynamically using multiple conditional rendering patterns (element variables, ternary expressions, and short-circuit evaluation), showcasing array mapping and key bindings.

## Project Structure

```text
Exercise13_BloggerApp/
├── bloggerapp/
│   ├── package.json                                 # Project dependencies and npm launcher
│   ├── public/
│   │   └── index.html                               # Base HTML entry page
│   └── src/
│       ├── Components/
│       │   ├── BookDetails.js                       # Book lists using map and keys
│       │   ├── BlogDetails.js                       # Blog lists using map and keys
│       │   └── CourseDetails.js                     # Course lists using map and keys
│       ├── App.css                                  # Dashboard viewport layout
│       ├── App.js                                   # Main view coordinating tab states and multi-conditional rendering
│       ├── index.css                                # Global styling rules
│       └── index.js                                 # Main script mounting App
└── README.md
```

---

## SME Theory & Concepts

### 1. Various Ways of Conditional Rendering in React
React supports multiple methods to conditionally render elements depending on application state:
* **Element Variables**: Declare a standard variable, update it with JSX within `if-else` blocks, and insert the variable in the return statement.
* **Ternary Operator (`condition ? true : false`)**: Inline expressions embedded in JSX. Recommended for quick binary choices.
* **Logical `&&` (Short-Circuit) Operator**: Renders the right-hand element only if the left-hand condition evaluates to `true`.
* **Switch / Case statement**: Recommended for handling more than three distinct states.

---

### 2. Lists & Keys in React
* **Rendering Lists**: React uses standard JavaScript Array methods like **`map()`** to loop through objects and output arrays of JSX elements.
* **Keys**: Keys are special string attributes you must include when creating lists of elements. 
  - **Purpose**: Keys help React identify which items have changed, been added, or been removed. This allows React to update only the modified list item rather than re-rendering the entire list.
  - **Rules**: Keys must be unique string identifiers among sibling elements. Avoid using array indices as keys if the list order can change, as it can cause rendering bugs.

---

### 3. Extracting Components with Keys
When extracting list elements into separate React components, always define the `key` attribute on the component tag inside the map loop, not on the root element inside the sub-component itself.
* **Correct**:
  ```jsx
  {items.map(item => <ListItem key={item.id} data={item} />)}
  ```
* **Incorrect** (Declaring inside the child component):
  ```jsx
  // Inside ListItem
  return <li key={data.id}>{data.text}</li>; // Warnings will occur!
  ```

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd bloggerapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser. Toggle between the tabs to see the element variables, ternary, and short-circuit rendering patterns update live on the page.
