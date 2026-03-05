package com.example.Shree.Traders.controller;

import com.example.Shree.Traders.model.Dealer;
import com.example.Shree.Traders.repository.DealerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dealers")
public class DealerController {

    @Autowired
    private DealerRepository dealerRepository;

    // ✅ View all dealers (ADMIN only)
    @GetMapping
    public List<Dealer> getAllDealers() {
        return dealerRepository.findAll();
    }

    @PutMapping("/{id}")
    public Dealer updateDealer(@PathVariable Long id, @RequestBody Dealer dealer) {
        Dealer existing = dealerRepository.findById(id).orElseThrow();
        existing.setName(dealer.getName());
        existing.setPhoneNumber(dealer.getPhoneNumber());
        existing.setVillage(dealer.getVillage());
        return dealerRepository.save(existing);
    }

    // ✅ Add new dealer (ADMIN only)
    @PostMapping
    public Dealer addDealer(@RequestBody Dealer dealer) {
        return dealerRepository.save(dealer);
    }

    // ✅ Search by phone
    @GetMapping("/search/phone/{phone}")
    public List<Dealer> searchByPhone(@PathVariable String phone) {
        return dealerRepository.findByPhoneNumber(phone);
    }

    // ✅ Search by name
    @GetMapping("/search/name/{name}")
    public List<Dealer> searchByName(@PathVariable String name) {
        return dealerRepository.findByNameContainingIgnoreCase(name);
    }

    // ✅ Delete dealer
    @DeleteMapping("/{id}")
    public String deleteDealer(@PathVariable Long id) {
        dealerRepository.deleteById(id);
        return "Dealer deleted successfully";
    }
}