package com.cognizant.loan.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import com.cognizant.loan.model.Loan;

@RestController
public class LoanController {

    private static final Logger LOGGER = LoggerFactory.getLogger(LoanController.class);

    @GetMapping("/loans/{number}")
    public Loan getLoanDetails(@PathVariable("number") String number) {
        LOGGER.info("Retrieving loan details for account number: {}", number);
        
        // Return dummy car loan details
        return new Loan(number, "car", 400000.0, 3258.0, 18);
    }
}
