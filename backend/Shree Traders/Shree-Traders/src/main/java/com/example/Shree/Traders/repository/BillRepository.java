package com.example.Shree.Traders.repository;

import com.example.Shree.Traders.model.Bill;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BillRepository extends JpaRepository<Bill, Long> {

    // Get all bills of a customer
    List<Bill> findByCustomerId(Long customerId);

    List<Bill> findByCustomer_Id(Long customerId);
}