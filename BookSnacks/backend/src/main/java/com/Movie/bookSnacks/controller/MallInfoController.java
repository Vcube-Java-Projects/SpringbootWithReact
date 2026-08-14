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

import com.Movie.bookSnacks.entity.MallInfoEntity;
import com.Movie.bookSnacks.service.MallInfoService;

@CrossOrigin(origins = "http://localhost:3000") 
@RestController
@RequestMapping("/api/malls")
public class MallInfoController {
	
	@Autowired
    private MallInfoService mallsService;

    @GetMapping("list")
    public List<MallInfoEntity> fetchAllMalls() {
        return mallsService.getAllMalls();
    }
    
    @PostMapping("add")
    public ResponseEntity<String> addMalls(@RequestBody MallInfoEntity mall){
    	System.out.println(mall);
    	if (mallsService.addMalls(mall)) {
			return ResponseEntity.ok("Mall added successful");
		} else {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Mall added fail");
		}
    }
    
    @PutMapping("update/{mId}")
    public ResponseEntity<String> updateMalls(@PathVariable("mId") long mId, @RequestBody MallInfoEntity mall) {
      
        mall.setMId(mId); 

        if (mallsService.updateMalls(mall)) {
            return ResponseEntity.ok("Mall updated successfully");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Mall update failed (duplicate name?)");
        }
    }
    
    @DeleteMapping("delete/{mId}")
    public ResponseEntity<String> deleteMalls(@PathVariable("mId") long mId) {

        if (mallsService.deleteMalls(mId)) {
            return ResponseEntity.ok("Mall updated successfully");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Mall update failed (duplicate name?)");
        }
    }

    
	
}
