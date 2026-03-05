package com.example.Shree.Traders.controller;

import com.example.Shree.Traders.model.*;
import com.example.Shree.Traders.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/billing")
@CrossOrigin
public class BillingController {


    @Autowired
    private BillRepository billRepository;

    @Autowired
    private BillItemRepository billItemRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private StockRepository stockRepository;


    // =====================================================
// GENERATE PROFESSIONAL INVOICE NUMBER (INV-0001)
// =====================================================
    private String generateInvoiceNumber(Long billId) {

        return "INV-" + String.format("%04d", billId);

    }


    // =====================================================
// CREATE BILL
// =====================================================
    @PostMapping("/create/{customerId}")
    @Transactional
    public ResponseEntity<?> createBill(
            @PathVariable Long customerId,
            @RequestBody List<BillItem> items,
            @RequestParam(defaultValue = "0") Double paidAmount) {

        if (items == null || items.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Bill must contain at least one item.");
        }

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));


        // ================= CREATE EMPTY BILL FIRST =================
        Bill bill = new Bill();
        bill.setCustomer(customer);
        bill.setPaidAmount(paidAmount);
        bill.setBillDateTime(LocalDateTime.now());
        bill.setTotalAmount(0.0);
        bill.setRemainingAmount(0.0);

        Bill savedBill = billRepository.save(bill);


        // ================= GENERATE INVOICE NUMBER =================
        String invoiceNumber = generateInvoiceNumber(savedBill.getId());
        savedBill.setInvoiceNumber(invoiceNumber);
        billRepository.save(savedBill);


        double totalAmount = 0.0;
        List<BillItem> billItems = new ArrayList<>();


        // ================= PROCESS BILL ITEMS =================
        for (BillItem item : items) {

            if (item.getStock() == null || item.getStock().getId() == null) {
                return ResponseEntity.badRequest()
                        .body("Stock ID is missing.");
            }

            Stock stock = stockRepository.findById(item.getStock().getId())
                    .orElseThrow(() -> new RuntimeException("Stock not found"));

            if (stock.getQuantity() < item.getQuantity()) {
                return ResponseEntity.badRequest()
                        .body("Insufficient stock for item: " + stock.getItemName());
            }

            // Reduce stock
            stock.setQuantity(stock.getQuantity() - item.getQuantity());
            stockRepository.save(stock);

            BillItem billItem = new BillItem();
            billItem.setBill(savedBill);
            billItem.setStock(stock);
            billItem.setQuantity(item.getQuantity());
            billItem.setPrice(stock.getPrice());
            billItem.setTotal(stock.getPrice() * item.getQuantity());

            totalAmount += billItem.getTotal();
            billItems.add(billItem);
        }


        // ================= SAVE BILL ITEMS =================
        billItemRepository.saveAll(billItems);


        // ================= UPDATE BILL TOTAL =================
        savedBill.setTotalAmount(totalAmount);
        savedBill.setRemainingAmount(totalAmount - paidAmount);
        billRepository.save(savedBill);


        // ================= RESPONSE FOR FRONTEND / WHATSAPP =================
        BillResponseDTO response = new BillResponseDTO(

                savedBill.getInvoiceNumber(),
                customer.getName(),
                customer.getPhoneNumber(),
                savedBill.getTotalAmount(),
                savedBill.getPaidAmount(),
                savedBill.getRemainingAmount()

        );

        return ResponseEntity.ok(response);
    }


    // =====================================================
// CUSTOMER BILL HISTORY
// =====================================================
    @GetMapping("/customer/{customerId}")
    public List<Bill> getBillsByCustomer(@PathVariable Long customerId) {

        return billRepository.findByCustomer_Id(customerId);

    }


    // =====================================================
// UPDATE PAYMENT
// =====================================================
    @PutMapping("/pay/{billId}")
    public ResponseEntity<?> updatePayment(
            @PathVariable Long billId,
            @RequestParam double amount) {

        Bill bill = billRepository.findById(billId)
                .orElseThrow(() -> new RuntimeException("Bill not found"));

        if (amount <= 0) {
            return ResponseEntity.badRequest()
                    .body("Invalid amount");
        }

        if (amount > bill.getRemainingAmount()) {
            return ResponseEntity.badRequest()
                    .body("Amount exceeds remaining amount");
        }

        bill.setPaidAmount(bill.getPaidAmount() + amount);
        bill.setRemainingAmount(bill.getRemainingAmount() - amount);

        billRepository.save(bill);

        return ResponseEntity.ok("Payment updated successfully");
    }


}
