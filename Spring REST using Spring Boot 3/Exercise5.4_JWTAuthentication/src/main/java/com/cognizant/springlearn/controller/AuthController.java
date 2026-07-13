package com.cognizant.springlearn.controller;

import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;

@RestController
public class AuthController {

    private static final Logger LOGGER = LoggerFactory.getLogger(AuthController.class);
    private static final String SECRET_KEY = "mySuperSecretKeyForJWTAuthenticationExample";

    @GetMapping("/authenticate")
    public Map<String, String> authenticate(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        LOGGER.info("Authentication request received.");
        
        if (authHeader == null || !authHeader.startsWith("Basic ")) {
            LOGGER.error("Missing or invalid Authorization header");
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid Authorization header");
        }

        try {
            // Read Authorization header and decode the username and password
            String base64Credentials = authHeader.substring("Basic ".length()).trim();
            byte[] decodedBytes = Base64.getDecoder().decode(base64Credentials);
            String credentials = new String(decodedBytes);
            
            String[] values = credentials.split(":", 2);
            if (values.length != 2) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credential format");
            }
            
            String username = values[0];
            String password = values[1];
            
            LOGGER.info("Decoded username: {}", username);
            
            // Generate token based on the user retrieved
            String token = JWT.create()
                    .withSubject(username)
                    .withIssuedAt(new Date())
                    .withExpiresAt(new Date(System.currentTimeMillis() + 3600000)) // 1 hour expiration
                    .sign(Algorithm.HMAC256(SECRET_KEY));
            
            Map<String, String> response = new HashMap<>();
            response.put("token", token);
            
            LOGGER.info("JWT Token successfully generated.");
            return response;
            
        } catch (IllegalArgumentException e) {
            LOGGER.error("Failed to decode credentials", e);
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Failed to decode credentials", e);
        }
    }
}
