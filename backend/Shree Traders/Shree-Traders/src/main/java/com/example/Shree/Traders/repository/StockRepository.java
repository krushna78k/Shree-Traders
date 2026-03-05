package com.example.Shree.Traders.repository;

import com.example.Shree.Traders.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockRepository extends JpaRepository<Stock, Long> {
}