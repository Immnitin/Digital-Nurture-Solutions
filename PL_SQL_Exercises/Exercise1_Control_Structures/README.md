# Exercise 1: Control Structures

PL/SQL exercises demonstrating loops, conditional logic, and cursor iteration for a banking application.

## Project Structure

```
Exercise1_Control_Structures/
├── setup.sql                    # Table creation and sample data
├── scenario1_senior_discount.sql # Senior citizen loan interest discount
├── scenario2_vip_promotion.sql   # VIP status based on balance
├── scenario3_loan_reminders.sql  # Loan due date reminders
└── README.md
```

## Database Schema

### customers
| Column        | Type           | Description              |
|---------------|----------------|--------------------------|
| customer_id   | NUMBER (PK)    | Unique customer ID       |
| customer_name | VARCHAR2(100)  | Customer full name       |
| age           | NUMBER         | Customer age             |
| balance       | NUMBER(12,2)   | Account balance          |
| is_vip        | CHAR(1)        | VIP flag ('Y' or 'N')    |

### loans
| Column        | Type           | Description              |
|---------------|----------------|--------------------------|
| loan_id       | NUMBER (PK)    | Unique loan ID           |
| customer_id   | NUMBER (FK)    | Reference to customer    |
| interest_rate | NUMBER(5,2)    | Loan interest rate (%)   |
| due_date      | DATE           | Loan repayment due date  |

## How to Run

Run scripts in order using SQL*Plus or SQL Developer:

```sql
@setup.sql
@scenario1_senior_discount.sql
@scenario2_vip_promotion.sql
@scenario3_loan_reminders.sql
```

> **Note:** Re-run `setup.sql` before each scenario if you need to reset data to its original state.

## Scenarios

### Scenario 1: Senior Citizen Interest Discount
Loops through all customers. If age > 60, applies a **1 percentage point discount** to their loan interest rates.

**Control structures:** `FOR` loop (cursor), `IF-THEN`

### Scenario 2: VIP Promotion
Iterates through all customers. Sets `is_vip = 'Y'` for those with balance > $10,000.

**Control structures:** `FOR` loop (cursor), `IF-THEN-ELSE`

### Scenario 3: Loan Due Reminders
Fetches loans due within the next 30 days and prints a reminder message for each customer.

**Control structures:** `FOR` loop (cursor), `IF-THEN` (empty result check)
