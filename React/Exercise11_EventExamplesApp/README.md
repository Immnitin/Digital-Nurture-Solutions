# Exercise 11: React Event Handling & Currency Convertor

A React application named `eventexamplesapp` demonstrating various event handling schemes: multiple method invocations on button clicks, passing parameters to event functions, handling React Synthetic Events, and intercepting form submit actions in a Rupees-to-Euro Currency Convertor.

## Project Structure

```text
Exercise11_EventExamplesApp/
├── eventexamplesapp/
│   ├── package.json                                 # Project dependencies and startup script
│   ├── public/
│   │   └── index.html                               # Base landing HTML page
│   └── src/
│       ├── Components/
│       │   ├── CounterAndEvents.js                  # Counter controls and parameter/synthetic event button triggers
│       │   └── CurrencyConvertor.js                 # Rupees to Euro form converter component
│       ├── App.css                                  # Portal alignment styles
│       ├── App.js                                   # Main parent viewport linking child cards
│       ├── index.css                                # Global baseline body styles
│       └── index.js                                 # Main script mounting App onto root node
└── README.md
```

---

## SME Theory & Concepts

### 1. React Events
React handles events in a very similar manner to standard HTML DOM events, but with a few syntactic differences.
* **Naming Convention**: React events are named using **camelCase** (e.g. `onClick`, `onSubmit`, `onChange`) rather than standard lowercase (`onclick`, `onsubmit`, `onchange`).
* **JSX Bindings**: Event handlers are passed as functions rather than strings.
  - **HTML**: `<button onclick="activateLasers()">`
  - **React**: `<button onClick={activateLasers}>`

---

### 2. Event Handlers & Passing Arguments
Event handlers are functions that run in response to triggered actions. If you need to pass custom arguments to an event handler, you must wrap it in an anonymous arrow function wrapper:
```jsx
// Incorrect (invokes the method immediately during render)
<button onClick={handleSayWelcome('welcome')}>

// Correct (invokes the method only when clicked)
<button onClick={() => handleSayWelcome('welcome')}>
```

---

### 3. Synthetic Event
A **Synthetic Event** is a cross-browser wrapper around the browser’s native event. 
* **Why it is needed**: Different web browsers implement event properties and methods differently. React defines these synthetic wrappers conforming to the W3C spec, ensuring that events behave identically across Chrome, Firefox, Safari, and Edge.
* **Accessing Native Event**: If you ever need to access the underlying native browser event directly, you can access it via the `e.nativeEvent` property.

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd eventexamplesapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser.
