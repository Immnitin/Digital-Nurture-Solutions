-- Scenario 1: Process monthly interest for all savings accounts
-- Applies 1% interest to the current balance of each savings account

SET SERVEROUTPUT ON;

CREATE OR REPLACE PROCEDURE ProcessMonthlyInterest AS
    v_accounts_updated NUMBER := 0;
    v_total_interest   NUMBER(12, 2) := 0;
BEGIN
    -- Calculate and update balance by applying 1% interest
    FOR acct_rec IN (SELECT account_id, account_name, balance FROM savings_accounts) LOOP
        UPDATE savings_accounts
        SET balance = balance + (balance * 0.01)
        WHERE account_id = acct_rec.account_id;

        v_accounts_updated := v_accounts_updated + 1;
        v_total_interest   := v_total_interest + (acct_rec.balance * 0.01);

        DBMS_OUTPUT.PUT_LINE(
            'Interest applied to ' || acct_rec.account_name ||
            ' - Old balance: $' || TO_CHAR(acct_rec.balance, '999,999.00') ||
            ', Interest: $' || TO_CHAR(acct_rec.balance * 0.01, '999,999.00')
        );
    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('---');
    DBMS_OUTPUT.PUT_LINE('Accounts updated: ' || v_accounts_updated);
    DBMS_OUTPUT.PUT_LINE('Total interest credited: $' || TO_CHAR(v_total_interest, '999,999.00'));
END ProcessMonthlyInterest;
/

-- Execute the procedure
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Before Monthly Interest Processing ===');
END;
/
SELECT account_id, account_name, balance FROM savings_accounts ORDER BY account_id;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== Processing Monthly Interest (1%) ===');
    ProcessMonthlyInterest;
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== After Monthly Interest Processing ===');
END;
/
SELECT account_id, account_name, balance FROM savings_accounts ORDER BY account_id;
/
