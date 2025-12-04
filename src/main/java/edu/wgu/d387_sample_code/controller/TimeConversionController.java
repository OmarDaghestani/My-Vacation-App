package edu.wgu.d387_sample_code.controller;

import edu.wgu.d387_sample_code.service.TimeConversionService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
public class TimeConversionController {

    private final TimeConversionService timeConversionService;

    public TimeConversionController() {
        this.timeConversionService = new TimeConversionService();
    }

    @GetMapping("/api/presentation-time")
    public String getPresentationTime() {
        return timeConversionService.getPresentationTimes();
    }
}
