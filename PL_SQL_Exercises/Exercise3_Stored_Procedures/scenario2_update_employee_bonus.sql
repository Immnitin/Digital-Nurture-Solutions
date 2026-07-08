-- Scenario 2: Update employee bonus based on department and bonus percentage
-- Adds a bonus percentage to the salary of employees in the specified department

SET SERVEROUTPUT ON;

CREATE OR REPLACE PROCEDURE UpdateEmployeeBonus(
    p_department  IN VARCHAR2,
    p_bonus_pct   IN NUMBER
) AS
    v_employees_updated NUMBER := 0;
BEGIN
    -- Validate bonus percentage
    IF p_bonus_pct < 0 THEN
        RAISE_APPLICATION_ERROR(-20010, 'Bonus percentage cannot be negative.');
    END IF;

    -- Update salary by adding bonus percentage for the given department
    FOR emp_rec IN (
        SELECT employee_id, emp_name, department, salary
        FROM employees
        WHERE department = p_department
    ) LOOP
        UPDATE employees
        SET salary = salary + (salary * p_bonus_pct / 100)
        WHERE employee_id = emp_rec.employee_id;

        v_employees_updated := v_employees_updated + 1;

        DBMS_OUTPUT.PUT_LINE(
            'Bonus applied to ' || emp_rec.emp_name ||
            ' (' || emp_rec.department || ')' ||
            ' - Old salary: $' || TO_CHAR(emp_rec.salary, '999,999.00') ||
            ', Bonus: ' || p_bonus_pct || '%' ||
            ', New salary: $' || TO_CHAR(emp_rec.salary + (emp_rec.salary * p_bonus_pct / 100), '999,999.00')
        );
    END LOOP;

    IF v_employees_updated = 0 THEN
        DBMS_OUTPUT.PUT_LINE('No employees found in department: ' || p_department);
    END IF;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('---');
    DBMS_OUTPUT.PUT_LINE('Employees updated in ' || p_department || ': ' || v_employees_updated);
END UpdateEmployeeBonus;
/

-- Execute the procedure: 10% bonus for IT department
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Before Bonus Update ===');
END;
/
SELECT employee_id, emp_name, department, salary FROM employees ORDER BY employee_id;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== Applying 10% Bonus to IT Department ===');
    UpdateEmployeeBonus(p_department => 'IT', p_bonus_pct => 10);
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== After Bonus Update ===');
END;
/
SELECT employee_id, emp_name, department, salary FROM employees ORDER BY employee_id;
/
