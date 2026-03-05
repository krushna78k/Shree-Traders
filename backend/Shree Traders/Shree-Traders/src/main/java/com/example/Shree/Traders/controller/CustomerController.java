package com.example.Shree.Traders.controller;
import org.springframework.http.ResponseEntity;
import com.example.Shree.Traders.model.Customer;
import com.example.Shree.Traders.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = "http://localhost:3000")
public class CustomerController {

    @Autowired
    private CustomerRepository customerRepository;

    // ✅ View all customers
    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // ✅ Add new customer
    @PostMapping
    public Customer addCustomer(@RequestBody Customer customer) {
        return customerRepository.save(customer);
    }

    // ✅ Update customer
    @PutMapping("/{id}")
    public Customer updateCustomer(@PathVariable Long id, @RequestBody Customer updatedCustomer) {

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        customer.setName(updatedCustomer.getName());
        customer.setPhoneNumber(updatedCustomer.getPhoneNumber());
        customer.setVillage(updatedCustomer.getVillage());

        return customerRepository.save(customer);
    }

    // ✅ Delete customer
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id) {
        try {
            customerRepository.deleteById(id);
            return ResponseEntity.ok("Customer deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Cannot delete customer. This customer has bills.");
        }
    }

    // ✅ Search by phone number
    @GetMapping("/search/phone/{phone}")
    public List<Customer> searchByPhone(@PathVariable String phone) {
        return customerRepository.findByPhoneNumber(phone);
    }

    // ✅ Search by name
    @GetMapping("/search/name/{name}")
    public List<Customer> searchByName(@PathVariable String name) {
        return customerRepository.findByNameContainingIgnoreCase(name);
    }
}