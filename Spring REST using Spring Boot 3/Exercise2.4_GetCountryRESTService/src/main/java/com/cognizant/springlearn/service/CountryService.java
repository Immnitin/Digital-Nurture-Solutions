package com.cognizant.springlearn.service;

import java.util.List;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.cognizant.springlearn.Country;

@Service
public class CountryService {

    @SuppressWarnings("unchecked")
    public Country getCountry(String code) {
        // Load target country.xml application context
        ApplicationContext context = new ClassPathXmlApplicationContext("country.xml");
        
        // Retrieve the List of Country beans
        List<Country> countries = context.getBean("countryList", List.class);
        
        // Match country using lambda expressions case-insensitively
        return countries.stream()
                .filter(country -> country.getCode().equalsIgnoreCase(code))
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Country not found with code: " + code));
    }
}
