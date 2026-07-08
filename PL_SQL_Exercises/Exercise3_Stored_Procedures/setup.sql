-- Setup script: Create tables and insert sample data for Stored Procedures exercises

-- Drop procedures if they exist
BEGIN EXECUTE IMMEDIATE 'DROP PROCEDURE TransferFunds'; EXCEPTION WHEN OTHERS THEN NULL; END;
/
BEGIN EXECUTE IMMEDIATE 'DROP PROCEDURE UpdateEmployeeBonus'; EXCEPTION WHEN OTHERS THEN NULL; END;
/
BEGIN EXECUTE IMMEDIATE 'DROP PROCEDURE ProcessMonthlyInterest'; EXCEPTION WHEN OTHERS THEN NULL; END;
/

-- Drop tables if they exist (for clean re-runs)
BEGIN EXECUTE IMMEDIATE 'DROP TABLE accounts CASCADE CONSTRAINTS'; EXCEPTION WHEN OTHERS THEN NULL; END;
/
BEGIN EXECUTE IMMEDIATE 'DROP TABLE employees CASCADE CONSTRAINTS'; EXCEPTION WHEN OTHERS THEN NULL; END;
/
BEGIN EXECUTE IMMEDIATE 'DROP TABLE savings_accounts CASCADE CONSTRAINTS'; EXCEPTION WHEN OTHERS THEN NULL; END;
/

-- Savings accounts table (Scenario 1)
CREATE TABLE savings_accounts (
    account_id   NUMBER PRIMARY KEY,
    account_name VARCHAR2(100) NOT NULL,
    balance      NUMBER(12, 2) DEFAULT 0
);

-- Employees table (Scenario 2)
CREATE TABLE employees (
    employee_id NUMBER PRIMARY KEY,
    emp_name    VARCHAR2(100) NOT NULL,
    department  VARCHAR2(50) NOT NULL,
    salary      NUMBER(12, 2) NOT NULL
);

-- Customer accounts table (Scenario 3)
CREATE TABLE accounts (
    account_id     NUMBER PRIMARY KEY,
    account_holder VARCHAR2(100) NOT NULL,
    balance        NUMBER(12, 2) DEFAULT 0
);

-- Sample savings accounts
INSERT INTO savings_accounts (account_id, account_name, balance) VALUES (1, 'Alice Savings',  5000.00);
INSERT INTO savings_accounts (account_id, account_name, balance) VALUES (2, 'Bob Savings',   12000.00);
INSERT INTO savings_accounts (account_id, account_name, balance) VALUES (3, 'Carol Savings',  8500.00);

-- Sample employees
INSERT INTO employees (employee_id, emp_name, department, salary) VALUES (101, 'David Lee',    'IT',        60000.00);
INSERT INTO employees (employee_id, emp_name, department, salary) VALUES (102, 'Emma Clark',     'IT',        55000.00);
INSERT INTO employees (employee_id, emp_name, department, salary) VALUES (103, 'Frank Miller',   'Finance',   62000.00);
INSERT INTO employees (employee_id, emp_name, department, salary) VALUES (104, 'Grace Hall',     'HR',        48000.00);
INSERT INTO employees (employee_id, emp_name, department, salary) VALUES (105, 'Henry Adams',    'IT',        70000.00);

-- Sample customer accounts
INSERT INTO accounts (account_id, account_holder, balance) VALUES (201, 'John Smith',  15000.00);
INSERT INTO accounts (account_id, account_holder, balance) VALUES (202, 'Mary Johnson', 8000.00);
INSERT INTO accounts (account_id, account_holder, balance) VALUES (203, 'Robert Brown',  2500.00);

COMMIT;
