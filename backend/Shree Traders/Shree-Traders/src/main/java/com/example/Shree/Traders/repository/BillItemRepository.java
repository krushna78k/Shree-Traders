package com.example.Shree.Traders.repository;

import com.example.Shree.Traders.model.BillItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BillItemRepository extends JpaRepository<BillItem, Long> {

    List<BillItem> findByBill_Id(Long billId);

}