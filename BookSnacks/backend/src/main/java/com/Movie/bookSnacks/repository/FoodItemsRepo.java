package com.Movie.bookSnacks.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.Movie.bookSnacks.entity.FoodItemsEntity;

@Repository
public interface FoodItemsRepo extends JpaRepository<FoodItemsEntity, Long>{

	FoodItemsEntity findByfName(String fName);

	List<FoodItemsEntity> findByMall_mId(long mallId);

}
