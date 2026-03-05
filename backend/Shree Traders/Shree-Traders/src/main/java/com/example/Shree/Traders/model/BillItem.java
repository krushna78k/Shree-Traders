package com.example.Shree.Traders.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
public class BillItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer quantity;
    private Double price;
    private Double total;

    // 🔹 Many items belong to one Bill
    @ManyToOne
    @JoinColumn(name = "bill_id")
    @JsonIgnore   // prevents infinite JSON loop
    private Bill bill;

    // 🔹 Many items belong to one Stock
    @ManyToOne
    @JoinColumn(name = "stock_id")
    private Stock stock;

    // =====================
    // Getters and Setters
    // =====================

    public Long getId() {
        return id;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Stock getStock() {
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
    }
}