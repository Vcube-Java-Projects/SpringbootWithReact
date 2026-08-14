package com.Movie.bookSnacks.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.Movie.bookSnacks.entity.UserInfoEntity;
import com.Movie.bookSnacks.service.UserInfoService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/auth")
public class UserInfoController {
	
	@Autowired
	private UserInfoService usersService;

	@PostMapping("/register")
	public ResponseEntity<String> registerUser(@RequestBody UserInfoEntity users) {
		if (usersService.registerUser(users)) {
			return ResponseEntity.ok("User registered successfully");
		} else {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Registration failed");
		}	
	}

	@PostMapping("/login")
	public ResponseEntity<?> loginUser(@RequestBody UserInfoEntity users) {
		UserInfoEntity user = usersService.loginUser(users);	
		if(user != null) {
			return ResponseEntity.ok(user);
		} else {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(java.util.Collections.singletonMap("message", "Invalid credentials"));
		}
	}

}
