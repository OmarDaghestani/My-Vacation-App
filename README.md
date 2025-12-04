# Landon Hotel Scheduling Application

## Step B1: Localization
I added English and French resource bundles (`messages_en.properties` and `messages_fr.properties`) to display a welcome message in both languages using multithreading.

## Step B2: Currency Conversion
I modified the frontend to display room prices in USD, CAD, and EUR. The prices in CAD and EUR are calculated using static conversion rates and displayed dynamically on the UI.

### Step B3
- Integrated time zone conversion functionality.
- Added a feature that converts the presentation time for an online event to Eastern Time, Mountain Time, and UTC.
- Successfully fetched the presentation times from the backend using a RESTful API.

## Step C: Dockerize the Application
1. **Dockerfile** created to package the Spring Boot application.
2. Built the image using:
   ```bash
   docker build -t d387-sample-code .
