package com.Movie.bookSnacks.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Movie.bookSnacks.entity.MallInfoEntity;

@Repository
public interface MallInfoRepo extends JpaRepository<MallInfoEntity, Long>{

	MallInfoEntity findBymName(String mName);
	
	

}
