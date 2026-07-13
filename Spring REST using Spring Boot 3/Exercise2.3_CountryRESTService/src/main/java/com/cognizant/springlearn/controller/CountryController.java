package com.cognizant.springlearn.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import com.cognizant.springlearn.Country;

@RestController
public class CountryController {

    private static final Logger LOGGER = LoggerFactory.getLogger(CountryController.class);

    @RequestMapping(value = "/country", method = RequestMethod.GET)
    public Country getCountryIndia() {
        LOGGER.info("getCountryIndia() method execution started.");
        
        // Load the XML configuration
        ApplicationContext context = new ClassPathXmlApplicationContext("country.xml");
        
        // Fetch the Country bean
        Country country = context.getBean("country", Country.class);
        
        LOGGER.info("getCountryIndia() method execution ended.");
        return country;
    }
}
