package com.Movie.bookSnacks.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Movie.bookSnacks.service.UserOtpService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/otp")
public class UserOtpController {

    @Autowired
    private UserOtpService otpService;

    @GetMapping("/send/{uEmail}")
    public ResponseEntity<String> sendOtp(@PathVariable("uEmail") String uEmail) {
        try {
            otpService.generateAndSendOtp(uEmail);
            return ResponseEntity.ok("OTP sent successfully to " + uEmail);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to send OTP: " + e.getMessage());
        }
    }

    @GetMapping("/verify/{uEmail}/{otp}")
    public boolean verifyOtp(@PathVariable("uEmail") String uEmail, @PathVariable("otp") String otp) {
        boolean isValid = otpService.verifyOtp(uEmail, otp);
        if (isValid) {
            return true;
        } else {
            return false;
        }
    }
    
}

