package com.Movie.bookSnacks.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Movie.bookSnacks.entity.UserInfoEntity;

@Repository
public interface UserInfoRepo extends JpaRepository<UserInfoEntity, Long>{

	UserInfoEntity findByuName(String uName);

}
