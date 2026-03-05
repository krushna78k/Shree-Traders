package com.example.Shree.Traders.controller;

import com.example.Shree.Traders.model.Stock;
import com.example.Shree.Traders.repository.StockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/stock")
public class StockController {

    @Autowired
    private StockRepository stockRepository;

    // ✅ View all stock (ADMIN + USER)
    @GetMapping
    public List<Stock> getAllStock() {
        return stockRepository.findAll();
    }

    // ✅ Add stock (ADMIN only - restricted by SecurityConfig)
    @PostMapping
    public Stock addStock(@RequestBody Stock stock) {
        return stockRepository.save(stock);
    }

    // ✅ Update stock by ID
    @PutMapping("/{id}")
    public Stock updateStock(@PathVariable Long id, @RequestBody Stock updatedStock) {

        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Stock not found with id: " + id));

        stock.setItemName(updatedStock.getItemName());
        stock.setPrice(updatedStock.getPrice());
        stock.setQuantity(updatedStock.getQuantity());

        return stockRepository.save(stock);
    }

    // ✅ Delete stock by ID
    @DeleteMapping("/{id}")
    public String deleteStock(@PathVariable Long id) {
        stockRepository.deleteById(id);
        return "Stock deleted successfully";
    }
}