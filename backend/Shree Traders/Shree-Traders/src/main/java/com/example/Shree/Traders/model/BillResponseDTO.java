package com.example.Shree.Traders.model;

public class BillResponseDTO {


    private String invoiceNumber;
    private String customerName;
    private String customerPhone;
    private Double totalAmount;
    private Double paidAmount;
    private Double remainingAmount;

    public BillResponseDTO(String invoiceNumber,
                           String customerName,
                           String customerPhone,
                           Double totalAmount,
                           Double paidAmount,
                           Double remainingAmount) {

        this.invoiceNumber = invoiceNumber;
        this.customerName = customerName;
        this.customerPhone = customerPhone;
        this.totalAmount = totalAmount;
        this.paidAmount = paidAmount;
        this.remainingAmount = remainingAmount;
    }

    public String getInvoiceNumber() {
        return invoiceNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getCustomerPhone() {
        return customerPhone;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public Double getPaidAmount() {
        return paidAmount;
    }

    public Double getRemainingAmount() {
        return remainingAmount;
    }


}
