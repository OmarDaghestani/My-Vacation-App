package edu.wgu.d387_sample_code.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Locale;
import java.util.ResourceBundle;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
public class WelcomeController {

    @GetMapping("/api/english-thread-message")
    public String getEnglishMessage() {
        return getLocalizedMessage(Locale.ENGLISH);
    }

    @GetMapping("/api/french-thread-message")
    public String getFrenchMessage() {
        return getLocalizedMessage(Locale.FRANCE);
    }

    private String getLocalizedMessage(Locale locale) {
        ResourceBundle bundle = ResourceBundle.getBundle("messages", locale);
        return bundle.getString("welcome.message");
    }
}
