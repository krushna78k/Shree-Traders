package com.example.Shree.Traders.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "bill")
@Getter
@Setter
public class Bill {

    // ================= PRIMARY KEY =================
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    // ================= INVOICE NUMBER =================
    // Example: INV-0001
    @Column(name = "invoice_number", unique = true)
    private String invoiceNumber;


    // ================= CUSTOMER =================
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;


    // ================= BILL AMOUNTS =================
    @Column(nullable = false)
    private double totalAmount = 0.0;

    @Column(nullable = false)
    private double paidAmount = 0.0;

    @Column(nullable = false)
    private double remainingAmount = 0.0;


    // ================= BILL DATE =================
    @Column(nullable = false)
    private LocalDateTime billDateTime;


    // ================= BILL ITEMS =================
    @OneToMany(mappedBy = "bill",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private List<BillItem> items;


    // ================= AUTO DATE =================
    @PrePersist
    protected void onCreate() {
        if (this.billDateTime == null) {
            this.billDateTime = LocalDateTime.now();
        }
    }
}