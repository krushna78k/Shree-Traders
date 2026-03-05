import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function DealerView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dealer, setDealer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDealer = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/dealers/${id}`
        );
        setDealer(res.data);
      } catch (err) {
        console.error(err);
        setError("Dealer not found or server error");
      } finally {
        setLoading(false);
      }
    };

    fetchDealer();
  }, [id]);

  if (loading) return <div>Loading dealer details...</div>;

  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div className="page">
      <div className="card">
        <h2>🚚 Dealer Details</h2>

        <p><strong>Name:</strong> {dealer.name}</p>
        <p><strong>Mobile:</strong> {dealer.phoneNumber}</p>
        <p><strong>Village:</strong> {dealer.village}</p>
        <p><strong>Product Amount:</strong> ₹ {dealer.productAmount}</p>
        <p><strong>Paid Amount:</strong> ₹ {dealer.paidAmount}</p>
        <p><strong>Reminder Amount:</strong> ₹ {dealer.reminderAmount}</p>

        <button
          className="primary-btn"
          onClick={() => navigate("/dealer")}
        >
          ← Back to Dealers
        </button>
      </div>
    </div>
  );
}

export default DealerView;