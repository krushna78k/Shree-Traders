package com.example.Shree.Traders.repository;

import com.example.Shree.Traders.model.Dealer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DealerRepository extends JpaRepository<Dealer, Long> {

    // Search by phone
    List<Dealer> findByPhoneNumber(String phoneNumber);

    // Search by name
    List<Dealer> findByNameContainingIgnoreCase(String name);
}