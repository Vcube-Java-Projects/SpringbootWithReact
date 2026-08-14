package com.Movie.bookSnacks.service;

public interface UserOtpService {

	void generateAndSendOtp(String email);

	boolean verifyOtp(String email, String otp);

}
