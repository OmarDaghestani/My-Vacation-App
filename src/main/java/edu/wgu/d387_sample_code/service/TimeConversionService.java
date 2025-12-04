package edu.wgu.d387_sample_code.service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

public class TimeConversionService {

    public String getPresentationTimes() {
        // Define the time of the presentation in Eastern Time
        LocalDateTime presentationTimeET = LocalDateTime.of(2024, 10, 3, 10, 30); // Example: Oct 3, 2024, 10:30 AM ET

        // Convert to ET, MT, and UTC time zones
        ZonedDateTime etTime = ZonedDateTime.of(presentationTimeET, ZoneId.of("America/New_York"));
        ZonedDateTime mtTime = etTime.withZoneSameInstant(ZoneId.of("America/Denver"));
        ZonedDateTime utcTime = etTime.withZoneSameInstant(ZoneId.of("UTC"));

        // Format the times
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("hh:mm a z");
        String result = "Eastern Time: " + etTime.format(formatter) +
                ", Mountain Time: " + mtTime.format(formatter) +
                ", UTC Time: " + utcTime.format(formatter);
        return result;
    }
}
