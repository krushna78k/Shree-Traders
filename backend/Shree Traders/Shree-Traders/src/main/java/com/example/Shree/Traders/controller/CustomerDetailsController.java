package com.example.Shree.Traders.controller;

import com.example.Shree.Traders.model.Customer;
import com.example.Shree.Traders.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/customer-details")
@CrossOrigin(origins = "http://localhost:3000")
public class CustomerDetailsController {

    private final CustomerRepository customerRepository;

    // Constructor Injection (Professional way)
    @Autowired
    public CustomerDetailsController(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    // ✅ Get Customer Details By ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getCustomerDetails(@PathVariable Long id) {

        Optional<Customer> customerOptional = customerRepository.findById(id);

        if (customerOptional.isPresent()) {
            return ResponseEntity.ok(customerOptional.get());
        } else {
            return ResponseEntity
                    .status(404)
                    .body("Customer not found with ID: " + id);
        }
    }
}