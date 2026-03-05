import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Customer.css";

function Customer({ user }) {

  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");

  const [loading, setLoading] = useState(false);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [deleteCustomerId, setDeleteCustomerId] = useState(null);

  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");

  const authHeader = {
    headers: {
      Authorization: "Basic " + btoa(user?.username + ":" + user?.password)
    }
  };

  const fetchCustomers = useCallback(async () => {

    if (!user) return;

    try {

      setLoading(true);

      const res = await axios.get(
        "http://localhost:8080/customers",
        authHeader
      );

      setCustomers(res.data);
      setFilteredCustomers(res.data);

    } catch (error) {

      console.error("Error fetching customers:", error);
      alert("Failed to load customers");

    } finally {

      setLoading(false);

    }

  }, [user]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  useEffect(() => {

    const filtered = customers.filter((c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phoneNumber.includes(searchTerm) ||
      c.village.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredCustomers(filtered);

  }, [searchTerm, customers]);

  const handleAddCustomer = async () => {

    if (!name || !phone || !village) {
      alert("Please fill all fields");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Mobile number must be exactly 10 digits");
      return;
    }

    try {

      await axios.post(
        "http://localhost:8080/customers",
        {
          name,
          phoneNumber: phone,
          village
        },
        authHeader
      );

      alert("Customer added successfully");

      setName("");
      setPhone("");
      setVillage("");

      fetchCustomers();

    } catch (error) {

      console.error("Error adding customer:", error);
      alert("Failed to add customer");

    }

  };

  const openDeleteModal = (id) => {
    setDeleteCustomerId(id);
    setShowAdminModal(true);
  };

  const confirmDelete = async () => {

    if (!adminUser || !adminPass) {
      alert("Admin credentials required");
      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/customers/${deleteCustomerId}`,
        {
          headers: {
            Authorization: "Basic " + btoa(adminUser + ":" + adminPass)
          }
        }
      );

      alert("Customer deleted successfully");

      setShowAdminModal(false);
      setAdminUser("");
      setAdminPass("");

      fetchCustomers();

    } catch (error) {

      console.error("Delete failed:", error);

      if (error.response && error.response.status === 409) {

        alert("Customer cannot be deleted because bills exist for this customer.");

      } else if (error.response && error.response.status === 401) {

        alert("Invalid admin credentials");

      } else {

        alert("Delete failed");

      }

    }

  };

  const handlePhoneChange = (e) => {

    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 10) {
      setPhone(value);
    }

  };

  return (

    <div className="customer-dashboard">

      <div className="dashboard-container">

        <div className="dashboard-header">

          <h1>Customer Management</h1>

          <button
            className="back-btn"
            onClick={() => navigate("/stock")}
          >
            ← Back to Stock
          </button>

        </div>

        <div className="stats-container">

          <div className="stat-card">
            <p>Total Customers</p>
            <h2>{customers.length}</h2>
          </div>

        </div>

        <div className="search-bar">

          <input
            placeholder="Search by name, phone or village..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

        <div className="add-customer-section">

          <h3>Add New Customer</h3>

          <div className="form-grid">

            <input
              placeholder="Customer Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Phone Number"
              value={phone}
              onChange={handlePhoneChange}
            />

            <input
              placeholder="Village"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={handleAddCustomer}
            >
              Add Customer
            </button>

          </div>

        </div>

        <div className="table-container">

          {loading ? (

            <div className="loading">Loading customers...</div>

          ) : (

            <table className="customer-table">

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

                {filteredCustomers.length === 0 ? (

                  <tr>
                    <td colSpan="5" className="empty-state">
                      No customers found
                    </td>
                  </tr>

                ) : (

                  filteredCustomers.map((c) => (

                    <tr key={c.id}>

                      <td>{c.id}</td>
                      <td>{c.name}</td>
                      <td>{c.phoneNumber}</td>
                      <td>{c.village}</td>

                      <td>

                        <button
                          className="view-btn"
                          onClick={() => navigate(`/customer/${c.id}`)}
                        >
                          View
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => openDeleteModal(c.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          )}

        </div>

        {showAdminModal && (

          <div className="modal-overlay">

            <div className="modal-box">

              <h3>Admin Verification</h3>

              <input
                placeholder="Admin Username"
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
              />

              <input
                type="password"
                placeholder="Admin Password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
              />

              <div className="modal-buttons">

                <button
                  className="cancel-btn"
                  onClick={() => setShowAdminModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="confirm-btn"
                  onClick={confirmDelete}
                >
                  Confirm Delete
                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default Customer;