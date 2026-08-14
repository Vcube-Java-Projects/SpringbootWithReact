package com.Movie.bookSnacks.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Movie.bookSnacks.entity.CartItemsEntity;

@Repository
public interface CartItemsRepo extends JpaRepository<CartItemsEntity, Long>{

}
