package com.Movie.bookSnacks.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.Movie.bookSnacks.entity.CartItemsEntity;
import com.Movie.bookSnacks.entity.OrdersEntity;
import com.Movie.bookSnacks.service.OrdersService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/orders")
public class OrdersController {

	@Autowired
	private OrdersService orderService;

	@PostMapping("addOrder")
	public ResponseEntity<String> addOrders(@RequestBody OrdersEntity order) {

	    	if (orderService.addOrders(order)) {
				return ResponseEntity.ok("Order added successful");
			} else {
				return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Order added fail");
			}
	    	
	}
	
	@PostMapping("addCart")
	public ResponseEntity<String> addCarts(@RequestBody List<CartItemsEntity> cart) {
		System.out.println(cart);

		return ResponseEntity.ok("Cart added successful");
	}

	@org.springframework.web.bind.annotation.GetMapping("/user/{uId}")
	public ResponseEntity<List<OrdersEntity>> getOrdersByUser(@org.springframework.web.bind.annotation.PathVariable long uId) {
		return ResponseEntity.ok(orderService.getOrdersByUser(uId));
	}

}
