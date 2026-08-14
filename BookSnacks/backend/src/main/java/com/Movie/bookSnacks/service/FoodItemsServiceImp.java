package com.Movie.bookSnacks.service;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.Movie.bookSnacks.entity.FoodItemsEntity;
import com.Movie.bookSnacks.repository.FoodItemsRepo;

@Service
public class FoodItemsServiceImp implements FoodItemsService {

	@Autowired
	private FoodItemsRepo foodRepo;

	@Override
	public List<FoodItemsEntity> getAllFoods(long mallId) {
		return foodRepo.findByMall_mId(mallId);
	}

	@Override
	public boolean addFoods(FoodItemsEntity food) {
		if (food.getMall().getMId() == 0) {
			return false;
		}
		foodRepo.save(food);
		return true;
	}

	@Override
	public boolean updateFoods(FoodItemsEntity food) {
		if (food.getFId() == 0) {
			return false;
		}
		foodRepo.save(food);
		return true;
	}

	@Override
	public boolean deleteFoods(long fId) {
		Optional<FoodItemsEntity> food = foodRepo.findById(fId);
		if (food.isEmpty()) {
			return false;
		}
		foodRepo.deleteById(fId);
		return true;
	}

}
