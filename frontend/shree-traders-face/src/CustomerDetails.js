import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./CustomerDetails.css";

function CustomerDetails({ user }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [stockList, setStockList] = useState([]);
  const [products, setProducts] = useState([{ stockId: "", quantity: 1 }]);
  const [paidAmount, setPaidAmount] = useState("");
  const [bills, setBills] = useState([]);
  const [paymentInputs, setPaymentInputs] = useState({});
  const [loading, setLoading] = useState(true);

  const [lastBill, setLastBill] = useState(null);

  const authHeader = {
    headers: {
      Authorization: "Basic " + btoa(user?.username + ":" + user?.password),
    },
  };

  // ================= LOAD DATA =================

  useEffect(() => {

    if (!user) return;

    const fetchData = async () => {

      try {

        const [customerRes, stockRes, historyRes] = await Promise.all([
          axios.get(`http://localhost:8080/customer-details/${id}`, authHeader),
          axios.get(`http://localhost:8080/stock`, authHeader),
          axios.get(`http://localhost:8080/billing/customer/${id}`, authHeader),
        ]);

        setCustomer(customerRes.data);
        setStockList(stockRes.data);
        setBills(historyRes.data);

      } catch (error) {

        console.error(error);
        alert("Failed to load data");

      } finally {

        setLoading(false);

      }

    };

    fetchData();

  }, [id, user]);

  // ================= PRODUCT HANDLING =================

  const handleProductChange = (index, field, value) => {

    const updated = [...products];
    updated[index][field] = value;
    setProducts(updated);

  };

  const addProduct = () => {

    setProducts([...products, { stockId: "", quantity: 1 }]);

  };

  // ================= CALCULATE TOTAL =================

  const calculateTotal = () => {

    return products.reduce((total, item) => {

      const stock = stockList.find(
        (s) => s.id === Number(item.stockId)
      );

      return total + (stock ? stock.price * item.quantity : 0);

    }, 0);

  };

  const totalAmount = calculateTotal();
  const remainingAmount = totalAmount - Number(paidAmount || 0);

  // ✅ TOTAL CUSTOMER BALANCE
  const totalRemainingBalance = bills.reduce(
    (sum, bill) => sum + bill.remainingAmount,
    0
  );

  // ================= CREATE BILL =================

  const handleSubmitBill = async () => {

    try {

      if (!products.some((p) => p.stockId)) {
        alert("Select at least one product");
        return;
      }

      if (Number(paidAmount) > totalAmount) {
        alert("Paid amount cannot be greater than total");
        return;
      }

      const billItems = products.map((item) => ({
        stock: { id: Number(item.stockId) },
        quantity: Number(item.quantity),
      }));

      const response = await axios.post(
        `http://localhost:8080/billing/create/${id}?paidAmount=${Number(paidAmount || 0)}`,
        billItems,
        authHeader
      );

      const bill = response.data;

      alert("Bill Created Successfully");

      setLastBill(bill);

      setProducts([{ stockId: "", quantity: 1 }]);
      setPaidAmount("");

      refreshBills();

    } catch (error) {

      console.error(error);
      alert("Error creating bill");

    }

  };

  // ================= SEND WHATSAPP =================

  const sendWhatsApp = () => {

    if (!lastBill) return;

    const message =
`🧾 Shree Traders

Invoice : ${lastBill.invoiceNumber}
Customer : ${lastBill.customerName}

Total : ₹${lastBill.totalAmount}
Paid : ₹${lastBill.paidAmount}
Remaining : ₹${lastBill.remainingAmount}

Thank you for your purchase!`;

    const phone = "91" + lastBill.customerPhone;

    const whatsappURL =
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

  };

  // ================= REFRESH BILL HISTORY =================

  const refreshBills = async () => {

    try {

      const res = await axios.get(
        `http://localhost:8080/billing/customer/${id}`,
        authHeader
      );

      setBills(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  // ================= UPDATE PAYMENT =================

  const handleUpdatePayment = async (bill) => {

    const amount = Number(paymentInputs[bill.id]);

    if (!amount || amount <= 0) {
      alert("Enter valid amount");
      return;
    }

    if (amount > bill.remainingAmount) {
      alert(`Cannot pay more than ₹${bill.remainingAmount}`);
      return;
    }

    try {

      await axios.put(
        `http://localhost:8080/billing/pay/${bill.id}?amount=${amount}`,
        {},
        authHeader
      );

      alert("Payment Updated");

      setPaymentInputs((prev) => ({
        ...prev,
        [bill.id]: "",
      }));

      refreshBills();

    } catch (error) {

      console.error(error);
      alert("Payment update failed");

    }

  };

  // ================= RENDER BILL ITEMS =================

  const renderItems = (bill) => {

    if (!bill.items) return "";

    return bill.items.map((item, index) => (

      <div key={index} className="item-line">
        {item.stock?.itemName} × {item.quantity}
      </div>

    ));

  };

  if (loading) return <div className="loading">Loading...</div>;

  return (

    <div className="enterprise-container">

      <div className="enterprise-header">

        <div>

          <h1>Billing Dashboard</h1>

          <p className="customer-label">
            Customer : <strong>{customer?.name}</strong>
          </p>

        </div>

        <button
          className="btn-back"
          onClick={() => navigate("/customer")}
        >
          ← Back
        </button>

      </div>

      {/* SUMMARY */}

      <div className="summary-grid">

        <div className="summary-box total">
          <span>Total Amount</span>
          <h2>₹ {totalAmount}</h2>
        </div>

        <div className="summary-box paid">
          <span>Paid</span>
          <h2>₹ {paidAmount || 0}</h2>
        </div>

        <div className="summary-box remaining">
          <span>Remaining</span>
          <h2>₹ {remainingAmount}</h2>
        </div>

        {/* ✅ NEW FIELD */}
        <div className="summary-box balance">
          <span>Customer Balance</span>
          <h2>₹ {totalRemainingBalance}</h2>
        </div>

      </div>

      {/* BILL CREATION */}

      <div className="billing-card">

        <h3>Create Bill</h3>

        {products.map((product, index) => (

          <div key={index} className="product-row">

            <select
              value={product.stockId}
              onChange={(e) =>
                handleProductChange(index, "stockId", e.target.value)
              }
            >

              <option value="">Select Item</option>

              {stockList.map((stock) => (
                <option key={stock.id} value={stock.id}>
                  {stock.itemName} - ₹{stock.price}
                </option>
              ))}

            </select>

            <input
              type="number"
              min="1"
              value={product.quantity}
              onChange={(e) =>
                handleProductChange(
                  index,
                  "quantity",
                  Math.max(1, Number(e.target.value))
                )
              }
            />

          </div>

        ))}

        <button className="btn-add" onClick={addProduct}>
          + Add Product
        </button>

        <input
          className="paid-input"
          type="number"
          placeholder="Paid Amount"
          value={paidAmount}
          onChange={(e) => setPaidAmount(e.target.value)}
        />

        <button className="btn-submit" onClick={handleSubmitBill}>
          Create Bill
        </button>

        {/* SPACE + WHATSAPP BUTTON */}

        {lastBill && (
          <div style={{ marginTop: "20px" }}>
            <button className="btn-whatsapp" onClick={sendWhatsApp}>
              📲 Send Bill on WhatsApp
            </button>
          </div>
        )}

      </div>

      {/* HISTORY */}

      <div className="history-card">

        <h3>Purchase History</h3>

        <div className="history-scroll">

          <table>

            <thead>
              <tr>
                <th>Invoice</th>
                <th>Items</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Remaining</th>
                <th>Date</th>
                <th>Pay</th>
              </tr>
            </thead>

            <tbody>

              {[...bills]
                .sort((a, b) => new Date(b.billDateTime) - new Date(a.billDateTime))
                .map((bill) => (

                  <tr key={bill.id}>

                    <td>{bill.invoiceNumber || bill.id}</td>

                    <td>{renderItems(bill)}</td>

                    <td>₹ {bill.totalAmount}</td>

                    <td>₹ {bill.paidAmount}</td>

                    <td className={bill.remainingAmount > 0 ? "red" : "green"}>
                      ₹ {bill.remainingAmount}
                    </td>

                    <td>
                      {bill.billDateTime
                        ? new Date(bill.billDateTime).toLocaleString()
                        : ""}
                    </td>

                    <td>

                      {bill.remainingAmount > 0 && (

                        <div className="pay-box">

                          <input
                            type="number"
                            placeholder="Amount"
                            value={paymentInputs[bill.id] || ""}
                            onChange={(e) =>
                              setPaymentInputs({
                                ...paymentInputs,
                                [bill.id]: e.target.value,
                              })
                            }
                          />

                          <button
                            onClick={() => handleUpdatePayment(bill)}
                          >
                            Pay
                          </button>

                        </div>

                      )}

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default CustomerDetails;