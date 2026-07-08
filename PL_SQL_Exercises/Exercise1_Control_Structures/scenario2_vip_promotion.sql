-- Scenario 2: Promote customers to VIP status based on balance over $10,000
-- Control structures used: LOOP (cursor FOR loop), IF-THEN

SET SERVEROUTPUT ON;

DECLARE
    v_vip_count NUMBER := 0;
BEGIN
    -- Iterate through all customers
    FOR cust_rec IN (SELECT customer_id, customer_name, balance, is_vip FROM customers) LOOP

        -- Set IsVIP to TRUE for customers with balance over $10,000
        IF cust_rec.balance > 10000 THEN

            UPDATE customers
            SET is_vip = 'Y'
            WHERE customer_id = cust_rec.customer_id;

            v_vip_count := v_vip_count + 1;

            DBMS_OUTPUT.PUT_LINE(
                'VIP status granted to ' || cust_rec.customer_name ||
                ' (Balance: $' || TO_CHAR(cust_rec.balance, '999,999.00') || ')'
            );
        ELSE
            DBMS_OUTPUT.PUT_LINE(
                'No VIP for ' || cust_rec.customer_name ||
                ' (Balance: $' || TO_CHAR(cust_rec.balance, '999,999.00') || ' - below threshold)'
            );
        END IF;

    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('---');
    DBMS_OUTPUT.PUT_LINE('Total customers promoted to VIP: ' || v_vip_count);
END;
/

-- Verify VIP status
SELECT customer_id, customer_name, balance, is_vip
FROM customers
ORDER BY customer_id;
