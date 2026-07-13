package com.cognizant.logging;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class LoggingExample {
    private static final Logger logger = LoggerFactory.getLogger(LoggingExample.class);

    public static void main(String[] args) {
        // Logging error messages and warning levels using SLF4J
        logger.error("This is an error message");
        logger.warn("This is a warning message");
    }
}
