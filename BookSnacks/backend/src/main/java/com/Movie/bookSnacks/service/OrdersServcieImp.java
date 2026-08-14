package com.Movie.bookSnacks.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.Movie.bookSnacks.entity.OrdersEntity;
import com.Movie.bookSnacks.repository.CartItemsRepo;
import com.Movie.bookSnacks.repository.OrdersRepo;

@Service
public class OrdersServcieImp implements OrdersService{
	
	@Autowired
	private OrdersRepo orders;
	
	@Autowired
	private CartItemsRepo carts;

	@Override
	public List<OrdersEntity> getAllOrders() {
		return orders.findAll();
	}
	
	@Override
	public List<OrdersEntity> getOrdersByUser(long uId) {
		return orders.findByUser_uId(uId);
	}
	
	@Override
	public boolean addOrders(OrdersEntity order) {
	    if (order.getItems() != null) {
	        order.getItems().forEach(item -> {
	            item.setOrder(order); 
	        });
	    }
	    
	    System.out.println("Saving Order: " + order);
	    orders.save(order);
	    return true;
	}


}
