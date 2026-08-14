package com.Movie.bookSnacks.service;

import java.util.List;

import com.Movie.bookSnacks.entity.OrdersEntity;

public interface OrdersService {
	
	List<OrdersEntity> getAllOrders();

	boolean addOrders(OrdersEntity orders);
	
	List<OrdersEntity> getOrdersByUser(long uId);
}
