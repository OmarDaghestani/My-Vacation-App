package edu.wgu.d387_sample_code;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import java.util.Locale;
import java.util.ResourceBundle;

@SpringBootApplication
public class D387SampleCodeApplication {


	public static void main(String[] args) {
		SpringApplication.run(D387SampleCodeApplication.class, args);

		// Create and start threads for English and French messages
		Thread englishThread = new Thread(() -> displayWelcomeMessage(Locale.ENGLISH));
		Thread frenchThread = new Thread(() -> displayWelcomeMessage(Locale.FRANCE));

		englishThread.start();
		frenchThread.start();
	}

	// Method to display welcome message based on the locale
	public static void displayWelcomeMessage(Locale locale) {
		ResourceBundle bundle = ResourceBundle.getBundle("messages", locale);
		String message = bundle.getString("welcome.message");
		System.out.println("Welcome Message in " + locale.getDisplayLanguage() + ": " + message);
	}


}
