package com.Movie.bookSnacks.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.Movie.bookSnacks.entity.UserInfoEntity;
import com.Movie.bookSnacks.repository.UserInfoRepo;

@Service
public class UserInfoServiceImp implements UserInfoService{
	
	@Autowired
	private UserInfoRepo userRepo;

	@Override
	public List<UserInfoEntity> getAllUsers() {
		return userRepo.findAll();
	}

	@Override
	public boolean registerUser(UserInfoEntity users) {
		 if (userRepo.findByuName(users.getUName()) != null) {
	            return false;
	        }
		 userRepo.save(users);
	        return true;
	}
	
	@Override
	public UserInfoEntity loginUser(UserInfoEntity users) {
		UserInfoEntity user = userRepo.findByuName(users.getUName());
		if (user != null && user.getUPsw().equals(users.getUPsw())) {
			return user;
		} else {
			return null;
		}
	}

}
