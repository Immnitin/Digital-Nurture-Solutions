# Exercise 12: Conditional Rendering & Flight Ticket Booking Portal

A React application named `ticketbookingapp` showcasing conditional rendering strategies in React to display varying views for anonymous Guest users (can only browse flights) and authenticated Users (can book tickets).

## Project Structure

```text
Exercise12_TicketBookingApp/
├── ticketbookingapp/
│   ├── package.json                                 # Project dependencies and script runner
│   ├── public/
│   │   └── index.html                               # Landing HTML framework page
│   └── src/
│       ├── App.css                                  # Layout styling
│       ├── App.js                                   # Main parent component implementing conditional structures
│       ├── index.css                                # Global styling rules
│       └── index.js                                 # React mounting loader
└── README.md
```

---

## SME Theory & Concepts

### 1. Conditional Rendering in React
Conditional rendering refers to rendering different UI elements or components based on certain states or conditions. This mirrors standard JavaScript conditionals like `if`, `else`, logical operators, and ternary expressions.

---

### 2. Element Variables
**Element Variables** are standard JavaScript variables used to store React elements (JSX). This technique helps keep the component’s return statement clean, clean-cut, and easy to read.
* **Example (Implemented in this Lab)**:
  ```javascript
  let authButton;
  if (isLoggedIn) {
      authButton = <LogoutButton onClick={handleLogout} />;
  } else {
      authButton = <LoginButton onClick={handleLogin} />;
  }

  // Inside JSX return
  return (
      <nav>
          {authButton}
      </nav>
  );
  ```

---

### 3. Preventing Components from Rendering
Sometimes a component might need to hide itself based on state or parameters. To prevent a component from rendering anything on screen, return **`null`** from its render or function output. This does not affect the firing of component lifecycle hooks.
* **Example**:
  ```javascript
  function WarningBanner({ warn }) {
      if (!warn) {
          return null; // Component does not render
      }
      return <div className="warning">Warning!</div>;
  }
  ```

---

## How to Run

### Command Line
Navigate to the project root and start the application:
```bash
cd ticketbookingapp
npm install
npm start
```
Once started, open `http://localhost:3000` in the browser. Click **Login** to authorize ticket bookings, and click **Logout** to return to guest mode.
