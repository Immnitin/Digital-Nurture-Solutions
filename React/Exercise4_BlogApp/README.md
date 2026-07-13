# Exercise 4: Component Lifecycle & JSON Fetching Blog Application

A React class-based application named `blogapp` demonstrating component lifecycle hooks (`componentDidMount` and `componentDidCatch`) by retrieving and rendering data from an external REST API (JSONPlaceholder).

## Project Structure

```text
Exercise4_BlogApp/
├── blogapp/
│   ├── package.json                                 # Package configuration
│   ├── public/
│   │   └── index.html                               # Entry HTML framework
│   └── src/
│       ├── App.css                                  # Styles for card lists
│       ├── App.js                                   # Main component rendering child Posts
│       ├── index.css                                # Global styles
│       ├── index.js                                 # React mounting script
│       ├── Post.js                                  # Post class properties model
│       └── Posts.js                                 # Posts class component with fetching and lifecycle methods
└── README.md
```

---

## SME Theory & Concepts

### 1. Need & Benefits of Component Lifecycle Hooks
React components undergo a lifecycle of creation, update, and destruction. Lifecycle hooks allow developers to run specific code at particular stages in this pipeline.
* **Benefits**:
  - **Resource Management**: Allocate resources (like starting web sockets, fetch requests, or timers) when a component mounts, and clean them up when it unmounts to prevent memory leaks.
  - **Performance Optimization**: Control when components should re-render or update.
  - **Error Handling**: Gracefully catch errors in child components and display fallback UIs.

---

### 2. Various Lifecycle Hook Methods (Class Components)

#### A. Mounting Phase (Creation)
1. **`constructor()`**: Initializes state and binds event handlers.
2. **`static getDerivedStateFromProps()`**: Updates state based on prop changes.
3. **`render()`**: Prepares the JSX output.
4. **`componentDidMount()`**: Invoked immediately after the component is rendered into the real DOM. Ideal for making HTTP requests (e.g. `fetch()`), starting timers, or setting up event listeners.

#### B. Updating Phase (Re-rendering due to state/prop changes)
1. **`static getDerivedStateFromProps()`**: Updates state.
2. **`shouldComponentUpdate()`**: Decides if a render cycle is needed (returns true/false).
3. **`render()`**: Re-prepares JSX.
4. **`getSnapshotBeforeUpdate()`**: Captures scroll positions or DOM details.
5. **`componentDidUpdate()`**: Invoked immediately after updating occurs.

#### C. Unmounting Phase (Destruction)
* **`componentWillUnmount()`**: Invoked immediately before a component is destroyed and removed from the DOM. Used for cleanup.

#### D. Error Handling
* **`componentDidCatch(error, info)`**: Invoked after a descendant component throws an error. Used to log errors and trigger fallback alerts/interfaces.

---

### 3. Sequence of Steps in Rendering a Component
1. **Triggering**: A render is triggered by initial mount, or by changes in state (`setState()`) or props.
2. **Rendering**: React calls the component's `render()` function to compile the JSX into a new Virtual DOM tree.
3. **Diffing**: React compares the new Virtual DOM tree with the previous Virtual DOM tree.
4. **Commiting**: React updates the actual browser DOM only with the differences found.
5. **DOM Painters**: The browser repaints the modified parts of the screen.

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd blogapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser.
