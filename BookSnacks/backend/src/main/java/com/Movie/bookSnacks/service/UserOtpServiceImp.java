package com.Movie.bookSnacks.service;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class UserOtpServiceImp implements UserOtpService {

    private Map<String, String> otpStore = new HashMap<>();

    @Autowired
    private JavaMailSender mailSender;

    @Override
    public void generateAndSendOtp(String email) {
        String otp = generateOtp();
        otpStore.put(email, otp);

        // Send email
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Your OTP for Movie Booking App");
        message.setText("Your OTP is: " + otp);

        mailSender.send(message);
        
    }

    @Override
    public boolean verifyOtp(String email, String otp) {
    	
        String storedOtp = otpStore.get(email);
        
        if(storedOtp != null && storedOtp.equals(otp)) {
        	return true;
        }else {
        	return false;
        }
    }

    private String generateOtp() {
        Random random = new Random();
        int otpInt = 1000 + random.nextInt(9000); 
        return String.valueOf(otpInt);
    }
}

