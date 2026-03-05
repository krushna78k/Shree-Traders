package com.example.Shree.Traders.repository;

import com.example.Shree.Traders.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    // Search by phone number
    List<Customer> findByPhoneNumber(String phoneNumber);

    // Search by name
    List<Customer> findByNameContainingIgnoreCase(String name);
}