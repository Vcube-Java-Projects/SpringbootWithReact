package com.Movie.bookSnacks.service;

import java.util.List;
import com.Movie.bookSnacks.entity.FoodItemsEntity;

public interface FoodItemsService {
	
	List<FoodItemsEntity> getAllFoods(long mallId);

	boolean addFoods(FoodItemsEntity foods);

	boolean updateFoods(FoodItemsEntity food);

	boolean deleteFoods(long fId);

}
