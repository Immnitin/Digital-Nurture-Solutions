# Exercise 3: Stored Procedures

PL/SQL stored procedures for banking operations: monthly interest processing, employee bonuses, and fund transfers.

## Project Structure

```
Exercise3_Stored_Procedures/
├── setup.sql                           # Table creation and sample data
├── scenario1_process_monthly_interest.sql  # ProcessMonthlyInterest
├── scenario2_update_employee_bonus.sql     # UpdateEmployeeBonus
├── scenario3_transfer_funds.sql            # TransferFunds
└── README.md
```

## Database Schema

### savings_accounts (Scenario 1)
| Column       | Type          | Description           |
|--------------|---------------|-----------------------|
| account_id   | NUMBER (PK)   | Savings account ID    |
| account_name | VARCHAR2(100) | Account holder name   |
| balance      | NUMBER(12,2)  | Current balance       |

### employees (Scenario 2)
| Column      | Type          | Description           |
|-------------|---------------|-----------------------|
| employee_id | NUMBER (PK)   | Employee ID           |
| emp_name    | VARCHAR2(100) | Employee name         |
| department  | VARCHAR2(50)  | Department name       |
| salary      | NUMBER(12,2)  | Current salary        |

### accounts (Scenario 3)
| Column         | Type          | Description           |
|----------------|---------------|-----------------------|
| account_id     | NUMBER (PK)   | Account ID            |
| account_holder | VARCHAR2(100) | Account holder name   |
| balance        | NUMBER(12,2)  | Current balance       |

## How to Run

Run scripts in order using SQL*Plus or SQL Developer:

```sql
@setup.sql
@scenario1_process_monthly_interest.sql
@scenario2_update_employee_bonus.sql
@scenario3_transfer_funds.sql
```

> **Note:** Re-run `setup.sql` before each scenario to reset data to its original state.

## Stored Procedures

### Scenario 1: `ProcessMonthlyInterest`
Calculates and updates the balance of **all savings accounts** by applying **1% interest** to the current balance.

```sql
EXEC ProcessMonthlyInterest;
```

### Scenario 2: `UpdateEmployeeBonus`
Updates the salary of employees in a given department by adding a **bonus percentage** passed as a parameter.

```sql
EXEC UpdateEmployeeBonus(p_department => 'IT', p_bonus_pct => 10);
```

| Parameter      | Type     | Description                        |
|----------------|----------|------------------------------------|
| p_department   | VARCHAR2 | Target department name             |
| p_bonus_pct    | NUMBER   | Bonus percentage to add to salary  |

### Scenario 3: `TransferFunds`
Transfers a specified amount from one account to another. Validates:
- Amount is greater than zero
- Source and destination accounts are different
- Source account has **sufficient balance**
- Both accounts exist

```sql
EXEC TransferFunds(p_from_account => 201, p_to_account => 202, p_amount => 2000);
```

| Parameter      | Type   | Description              |
|----------------|--------|--------------------------|
| p_from_account | NUMBER | Source account ID        |
| p_to_account   | NUMBER | Destination account ID   |
| p_amount       | NUMBER | Amount to transfer       |

## Error Handling

`TransferFunds` raises application errors for:
- `-20020` — Invalid transfer amount
- `-20021` — Same source and destination account
- `-20022` — Insufficient balance
- `-20023` — Account not found

`UpdateEmployeeBonus` raises:
- `-20010` — Negative bonus percentage
