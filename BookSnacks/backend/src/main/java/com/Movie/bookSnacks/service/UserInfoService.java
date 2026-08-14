package com.Movie.bookSnacks.service;

import java.util.List;

import com.Movie.bookSnacks.entity.UserInfoEntity;

public interface UserInfoService {

	List<UserInfoEntity> getAllUsers();

	boolean registerUser(UserInfoEntity users);

	UserInfoEntity loginUser(UserInfoEntity users);

}
