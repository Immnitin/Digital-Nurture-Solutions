-- Setup script: Create tables and insert sample data for Control Structures exercises

-- Drop tables if they exist (for clean re-runs)
BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE loans CASCADE CONSTRAINTS';
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

BEGIN
    EXECUTE IMMEDIATE 'DROP TABLE customers CASCADE CONSTRAINTS';
EXCEPTION
    WHEN OTHERS THEN NULL;
END;
/

-- Customers table
CREATE TABLE customers (
    customer_id   NUMBER PRIMARY KEY,
    customer_name VARCHAR2(100) NOT NULL,
    age           NUMBER NOT NULL,
    balance       NUMBER(12, 2) DEFAULT 0,
    is_vip        CHAR(1) DEFAULT 'N' CHECK (is_vip IN ('Y', 'N'))
);

-- Loans table
CREATE TABLE loans (
    loan_id       NUMBER PRIMARY KEY,
    customer_id   NUMBER NOT NULL,
    interest_rate NUMBER(5, 2) NOT NULL,
    due_date      DATE NOT NULL,
    CONSTRAINT fk_loans_customer FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- Sample customers
INSERT INTO customers (customer_id, customer_name, age, balance, is_vip) VALUES (1, 'John Smith',   45,  8500.00,  'N');
INSERT INTO customers (customer_id, customer_name, age, balance, is_vip) VALUES (2, 'Mary Johnson',  65, 15000.00,  'N');
INSERT INTO customers (customer_id, customer_name, age, balance, is_vip) VALUES (3, 'Robert Brown',  72,  5200.00,  'N');
INSERT INTO customers (customer_id, customer_name, age, balance, is_vip) VALUES (4, 'Sarah Davis',   38, 25000.00,  'N');
INSERT INTO customers (customer_id, customer_name, age, balance, is_vip) VALUES (5, 'James Wilson',  61,  9800.00,  'N');

-- Sample loans
INSERT INTO loans (loan_id, customer_id, interest_rate, due_date) VALUES (101, 1, 6.50, SYSDATE + 45);
INSERT INTO loans (loan_id, customer_id, interest_rate, due_date) VALUES (102, 2, 7.00, SYSDATE + 15);
INSERT INTO loans (loan_id, customer_id, interest_rate, due_date) VALUES (103, 3, 5.75, SYSDATE + 20);
INSERT INTO loans (loan_id, customer_id, interest_rate, due_date) VALUES (104, 4, 6.25, SYSDATE + 60);
INSERT INTO loans (loan_id, customer_id, interest_rate, due_date) VALUES (105, 5, 8.00, SYSDATE + 10);
INSERT INTO loans (loan_id, customer_id, interest_rate, due_date) VALUES (106, 2, 6.00, SYSDATE + 90);

COMMIT;
