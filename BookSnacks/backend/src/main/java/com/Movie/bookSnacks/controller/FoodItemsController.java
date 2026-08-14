package com.Movie.bookSnacks.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.Movie.bookSnacks.entity.FoodItemsEntity;
import com.Movie.bookSnacks.service.FoodItemsService;

@CrossOrigin(origins = "http://localhost:3000") 
@RestController
@RequestMapping("/api/foods")
public class FoodItemsController {
	
	@Autowired
    private FoodItemsService foodsService;

    @GetMapping("byMall/{mallId}")
    public List<FoodItemsEntity> fetchAllMalls(@PathVariable("mallId") long mallId) {
        return foodsService.getAllFoods(mallId);
    }
    

    
    @PostMapping("add")
    public ResponseEntity<String> addFoods(@RequestBody FoodItemsEntity food){
    	System.out.println(food);
      	
    	if (foodsService.addFoods(food)) {
			return ResponseEntity.ok("Food added successful");
		} else {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Food added fail");
		}
    }
    
    @PutMapping("update/{fId}")
    public ResponseEntity<String> updateFoods(@PathVariable("fId") long fId, @RequestBody FoodItemsEntity food) {
      
        food.setFId(fId); 

        if (foodsService.updateFoods(food)) {
            return ResponseEntity.ok("Food updated successfully");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Food update failed (duplicate name?)");
        }
    }
    
    @DeleteMapping("delete/{fId}")
    public ResponseEntity<String> deleteFoods(@PathVariable("fId") long fId) {

        if (foodsService.deleteFoods(fId)) {
            return ResponseEntity.ok("Food deleted successfully");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Food delete failed");
        }
    }

}
