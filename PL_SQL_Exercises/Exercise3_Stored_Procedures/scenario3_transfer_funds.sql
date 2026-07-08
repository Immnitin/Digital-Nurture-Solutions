-- Scenario 3: Transfer funds between customer accounts
-- Checks sufficient balance before transferring the specified amount

SET SERVEROUTPUT ON;

CREATE OR REPLACE PROCEDURE TransferFunds(
    p_from_account IN NUMBER,
    p_to_account   IN NUMBER,
    p_amount       IN NUMBER
) AS
    v_from_balance  NUMBER(12, 2);
    v_from_holder   VARCHAR2(100);
    v_to_holder     VARCHAR2(100);
BEGIN
    -- Validate transfer amount
    IF p_amount <= 0 THEN
        RAISE_APPLICATION_ERROR(-20020, 'Transfer amount must be greater than zero.');
    END IF;

    IF p_from_account = p_to_account THEN
        RAISE_APPLICATION_ERROR(-20021, 'Source and destination accounts must be different.');
    END IF;

    -- Lock and fetch source account balance
    SELECT account_holder, balance
    INTO v_from_holder, v_from_balance
    FROM accounts
    WHERE account_id = p_from_account
    FOR UPDATE;

    -- Check sufficient balance in source account
    IF v_from_balance < p_amount THEN
        RAISE_APPLICATION_ERROR(-20022,
            'Insufficient balance. Available: $' || TO_CHAR(v_from_balance, '999,999.00') ||
            ', Requested: $' || TO_CHAR(p_amount, '999,999.00'));
    END IF;

    -- Verify destination account exists
    SELECT account_holder
    INTO v_to_holder
    FROM accounts
    WHERE account_id = p_to_account;

    -- Deduct from source account
    UPDATE accounts
    SET balance = balance - p_amount
    WHERE account_id = p_from_account;

    -- Credit destination account
    UPDATE accounts
    SET balance = balance + p_amount
    WHERE account_id = p_to_account;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Transfer successful!');
    DBMS_OUTPUT.PUT_LINE(
        'From: ' || v_from_holder || ' (Account ' || p_from_account || ')' ||
        ' -> To: ' || v_to_holder || ' (Account ' || p_to_account || ')'
    );
    DBMS_OUTPUT.PUT_LINE('Amount transferred: $' || TO_CHAR(p_amount, '999,999.00'));

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        ROLLBACK;
        RAISE_APPLICATION_ERROR(-20023, 'One or both account IDs do not exist.');
    WHEN OTHERS THEN
        ROLLBACK;
        RAISE;
END TransferFunds;
/

-- Execute the procedure: Transfer $2000 from account 201 to account 202
BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Before Fund Transfer ===');
END;
/
SELECT account_id, account_holder, balance FROM accounts ORDER BY account_id;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== Transferring $2,000 from Account 201 to Account 202 ===');
    TransferFunds(p_from_account => 201, p_to_account => 202, p_amount => 2000);
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== After Fund Transfer ===');
END;
/
SELECT account_id, account_holder, balance FROM accounts ORDER BY account_id;
/

-- Test insufficient balance scenario
BEGIN
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('=== Testing Insufficient Balance (should fail) ===');
    TransferFunds(p_from_account => 203, p_to_account => 201, p_amount => 5000);
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Expected error: ' || SQLERRM);
END;
/
