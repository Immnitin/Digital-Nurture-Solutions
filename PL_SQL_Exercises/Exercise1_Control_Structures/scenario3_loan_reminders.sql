-- Scenario 3: Send reminders to customers whose loans are due within the next 30 days
-- Control structures used: LOOP (cursor FOR loop), implicit cursor fetch

SET SERVEROUTPUT ON;

DECLARE
    v_reminder_count NUMBER := 0;
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Loan Due Reminders (Next 30 Days) ===');
    DBMS_OUTPUT.PUT_LINE('');

    -- Fetch all loans due in the next 30 days
    FOR loan_rec IN (
        SELECT
            c.customer_id,
            c.customer_name,
            l.loan_id,
            l.due_date,
            l.interest_rate
        FROM loans l
        JOIN customers c ON l.customer_id = c.customer_id
        WHERE l.due_date BETWEEN SYSDATE AND SYSDATE + 30
        ORDER BY l.due_date
    ) LOOP

        v_reminder_count := v_reminder_count + 1;

        -- Print reminder message for each customer
        DBMS_OUTPUT.PUT_LINE(
            'REMINDER: Dear ' || loan_rec.customer_name ||
            ', your loan (ID: ' || loan_rec.loan_id ||
            ') is due on ' || TO_CHAR(loan_rec.due_date, 'DD-MON-YYYY') ||
            '. Current interest rate: ' || loan_rec.interest_rate || '%.'
        );
        DBMS_OUTPUT.PUT_LINE('');

    END LOOP;

    IF v_reminder_count = 0 THEN
        DBMS_OUTPUT.PUT_LINE('No loans due within the next 30 days.');
    ELSE
        DBMS_OUTPUT.PUT_LINE('---');
        DBMS_OUTPUT.PUT_LINE('Total reminders sent: ' || v_reminder_count);
    END IF;
END;
/
