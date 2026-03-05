import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";








function Dealer() {
  const navigate = useNavigate();




  

  const [dealers, setDealers] = useState([]);
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [village, setVillage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch Dealers
  const fetchDealers = async () => {
    try {
      const res = await axios.get("/dealers");
      setDealers(res.data);
    } catch (err) {
      console.error("Error fetching dealers:", err);
    }
  };

  useEffect(() => {
    fetchDealers();
  }, []);

  // Add / Update Dealer
  const handleSubmit = async () => {
    if (!name || !phoneNumber || !village) {
      alert("All fields required");
      return;
    }

    try {
      if (editingId) {
        await axios.put(`/dealers/${editingId}`, {
          name,
          phoneNumber,
          village,
        });
        setEditingId(null);
      } else {
        await axios.post("/dealers", {
          name,
          phoneNumber,
          village,
        });
      }

      // Clear fields
      setName("");
      setPhoneNumber("");
      setVillage("");

      fetchDealers();
    } catch (err) {
      console.error("Error saving dealer:", err);
    }
  };

  // Delete Dealer
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/dealers/${id}`);
      fetchDealers();
    } catch (err) {
      console.error("Error deleting dealer:", err);
    }
  };

  // Edit Dealer
  const handleEdit = (dealer) => {
    setName(dealer.name);
    setPhoneNumber(dealer.phoneNumber);
    setVillage(dealer.village);
    setEditingId(dealer.id);
  };

  return (
    <div className="page">
      {/* Form Section */}
      <div className="card">
        <h2 className="title">🚚 Dealer Management</h2>

        <div className="form-row">
          <input
            className="input"
            placeholder="Dealer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />

          <input
            className="input"
            placeholder="Village"
            value={village}
            onChange={(e) => setVillage(e.target.value)}
          />

          <button className="primary-btn" onClick={handleSubmit}>
            {editingId ? "Update Dealer" : "Add Dealer"}
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Village</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {dealers.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.name}</td>
                <td>{d.phoneNumber}</td>
                <td>{d.village}</td>
                <td>
                  {/* View Button */}
                  <button
                    className="secondary-btn"
                    onClick={() => navigate(`/dealer/${d.id}`)}
                    style={{ marginRight: "6px" }}
                  >
                    View
                  </button>

                  {/* Edit Button */}
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(d)}
                    style={{ marginRight: "6px" }}
                  >
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(d.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        className="secondary-btn"
        onClick={() => navigate("/stock")}
      >
        ← Back to Stock
      </button>
    </div>
  );
}

export default Dealer;