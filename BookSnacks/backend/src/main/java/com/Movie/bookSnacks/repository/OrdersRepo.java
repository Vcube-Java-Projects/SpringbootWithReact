package com.Movie.bookSnacks.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.Movie.bookSnacks.entity.OrdersEntity;

import java.util.List;

@Repository
public interface OrdersRepo extends JpaRepository<OrdersEntity, Long>{
    List<OrdersEntity> findByUser_uId(long uId);
}
