-- Scenario 1: Apply 1% discount to loan interest rates for customers above 60 years old
-- Control structures used: LOOP (cursor FOR loop), IF-THEN

SET SERVEROUTPUT ON;

DECLARE
    v_customers_updated NUMBER := 0;
BEGIN
    -- Loop through all customers
    FOR cust_rec IN (SELECT customer_id, customer_name, age FROM customers) LOOP

        -- Check if customer is above 60 years old
        IF cust_rec.age > 60 THEN

            -- Apply 1% discount (subtract 1 percentage point) to all loans of this customer
            UPDATE loans
            SET interest_rate = interest_rate - 1
            WHERE customer_id = cust_rec.customer_id
              AND interest_rate > 0;

            v_customers_updated := v_customers_updated + SQL%ROWCOUNT;

            DBMS_OUTPUT.PUT_LINE(
                'Discount applied for ' || cust_rec.customer_name ||
                ' (Age: ' || cust_rec.age || ') - Loans updated: ' || SQL%ROWCOUNT
            );
        END IF;

    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('---');
    DBMS_OUTPUT.PUT_LINE('Total loan records updated: ' || v_customers_updated);
END;
/

-- Verify updated interest rates for senior customers
SELECT c.customer_name, c.age, l.loan_id, l.interest_rate
FROM customers c
JOIN loans l ON c.customer_id = l.customer_id
WHERE c.age > 60
ORDER BY c.customer_id, l.loan_id;
