import React, { useState } from "react";
import axios from "axios";
import "./AddStock.css";

function AddStock({ user, refreshStocks, stocks = [] }) {

  const [itemName, setItemName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {

    if (!itemName || !price || !quantity) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const newStock = {
        itemName,
        price: parseFloat(price),
        quantity: parseInt(quantity)
      };

      await axios.post(
        "http://localhost:8080/stock",
        newStock,
        {
          headers: {
            Authorization: "Basic " + btoa(user.username + ":" + user.password)
          }
        }
      );

      alert("Stock added successfully!");

      setItemName("");
      setPrice("");
      setQuantity("");

      refreshStocks();

    } catch (error) {

      console.error("Error adding stock:", error);
      alert("Only ADMIN can add stock!");

    } finally {

      setLoading(false);

    }

  };



  // DELETE STOCK WITH PASSWORD CONFIRMATION

  const handleDelete = async (id) => {

    const password = prompt("Enter ADMIN password to delete stock");

    if (!password) return;

    try {

      await axios.delete(
        `http://localhost:8080/stock/${id}`,
        {
          headers: {
            Authorization: "Basic " + btoa(user.username + ":" + password)
          }
        }
      );

      alert("Stock deleted successfully");

      refreshStocks();

    } catch (error) {

      alert("Wrong password or not authorized");

    }

  };


  return (

    <div className="stock-page">

      <div className="add-stock-card">

        <h2 className="add-stock-title">
          📦 Add New Stock
        </h2>

        <div className="stock-form">

          <input
            type="text"
            placeholder="Item Name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <button
            className="add-stock-btn"
            onClick={handleAdd}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Stock"}
          </button>

        </div>

      </div>



      {/* STOCK LIST */}

      <div className="stock-table-card">

        <h2 className="stock-title">
          📊 Stock Inventory
        </h2>

        <table className="stock-table">

          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {stocks.map((stock) => (

              <tr key={stock.id}>

                <td>{stock.itemName}</td>
                <td>₹{stock.price}</td>
                <td>{stock.quantity}</td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(stock.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AddStock;