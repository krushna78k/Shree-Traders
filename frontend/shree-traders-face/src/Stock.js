import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import AddStock from "./AddStock";
import { useNavigate } from "react-router-dom";

function Stock({ user }) {

  const navigate = useNavigate();

  const [stocks, setStocks] = useState([]);

  // 🔹 Edit states
  const [editingId, setEditingId] = useState(null);
  const [editItemName, setEditItemName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editQuantity, setEditQuantity] = useState("");

  // ✅ Role check
  const isAdmin = user?.role === "ROLE_ADMIN";

  // 🔹 Fetch stocks
  const fetchStocks = useCallback(() => {
    if (!user) return;

    axios.get("http://localhost:8080/stock", {
      headers: {
        Authorization: "Basic " + btoa(user.username + ":" + user.password)
      }
    })
    .then(response => {
      setStocks(response.data);
    })
    .catch(error => {
      console.error("Error fetching stock:", error);
    });

  }, [user]);

  useEffect(() => {
    fetchStocks();
  }, [fetchStocks]);

  // 🔹 Delete stock
  const handleDelete = (id) => {

    if (!window.confirm("Are you sure you want to delete?")) return;

    axios.delete(`http://localhost:8080/stock/${id}`, {
      headers: {
        Authorization: "Basic " + btoa(user.username + ":" + user.password)
      }
    })
    .then(() => {
      alert("Stock deleted successfully!");
      fetchStocks();
    })
    .catch(() => {
      alert("Only ADMIN can delete!");
    });
  };

  // 🔹 Update stock
  const handleUpdate = () => {

    const updatedStock = {
      itemName: editItemName,
      price: editPrice,
      quantity: editQuantity
    };

    axios.put(`http://localhost:8080/stock/${editingId}`, updatedStock, {
      headers: {
        Authorization: "Basic " + btoa(user.username + ":" + user.password)
      }
    })
    .then(() => {
      alert("Stock updated successfully!");
      setEditingId(null);
      fetchStocks();
    })
    .catch(() => {
      alert("Only ADMIN can update!");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 Stock List</h2>

      {/* 🔹 Navigation Buttons (Only ADMIN) */}
      {isAdmin && (
        <div style={{ marginBottom: "15px" }}>
          <button onClick={() => navigate("/customer")}>
            👥 Customer Details
          </button>

          <button
            onClick={() => navigate("/dealer")}
            style={{ marginLeft: "10px" }}
          >
            🚚 Dealer Details
          </button>
        </div>
      )}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Item Name</th>
            <th>Price</th>
            <th>Quantity</th>
            {isAdmin && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {stocks.map(stock => (
            <tr key={stock.id}>
              <td>{stock.id}</td>
              <td>{stock.itemName}</td>
              <td>₹ {stock.price}</td>
              <td>{stock.quantity}</td>

              {isAdmin && (
                <td>
                  <button onClick={() => handleDelete(stock.id)}>
                    ❌ Delete
                  </button>

                  <button
                    onClick={() => {
                      setEditingId(stock.id);
                      setEditItemName(stock.itemName);
                      setEditPrice(stock.price);
                      setEditQuantity(stock.quantity);
                    }}
                    style={{ marginLeft: "10px" }}
                  >
                    ✏ Update
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔹 Update Form */}
      {isAdmin && editingId && (
        <div style={{ marginTop: "20px" }}>
          <h3>Update Stock</h3>

          <input
            value={editItemName}
            onChange={(e) => setEditItemName(e.target.value)}
          />
          <br /><br />

          <input
            type="number"
            value={editPrice}
            onChange={(e) => setEditPrice(e.target.value)}
          />
          <br /><br />

          <input
            type="number"
            value={editQuantity}
            onChange={(e) => setEditQuantity(e.target.value)}
          />
          <br /><br />

          <button onClick={handleUpdate}>Save</button>
          <button
            onClick={() => setEditingId(null)}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </div>
      )}

      {/* 🔹 Add Stock only for ADMIN */}
      {isAdmin && (
        <AddStock user={user} refreshStocks={fetchStocks} />
      )}

    </div>
  );
}

export default Stock;