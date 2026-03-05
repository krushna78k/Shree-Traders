import React, { useEffect, useState } from "react";
import axios from "axios";

function DueList({ user }) {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return; // ✅ prevent crash if user null

    axios
      .get("http://localhost:8080/billing/due-list", {
        headers: {
          Authorization:
            "Basic " + btoa(user.username + ":" + user.password),
        },
      })
      .then((res) => {
        setBills(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching due list:", err);
        setLoading(false);
      });
  }, [user]);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>💰 Customer Due List</h2>

      {loading ? (
        <p>Loading...</p>
      ) : bills.length === 0 ? (
        <p>No dues available.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead style={{ background: "#1f2937", color: "white" }}>
            <tr>
              <th style={thStyle}>Bill ID</th>
              <th style={thStyle}>Customer Name</th>
              <th style={thStyle}>Remaining Amount</th>
            </tr>
          </thead>

          <tbody>
            {bills.map((bill) => (
              <tr key={bill.id} style={{ textAlign: "center" }}>
                <td style={tdStyle}>{bill.id}</td>
                <td style={tdStyle}>
                  {bill.customer?.name || "N/A"}
                </td>
                <td style={{ ...tdStyle, color: "red", fontWeight: "bold" }}>
                  ₹ {bill.remainingAmount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const thStyle = {
  padding: "12px",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
};

export default DueList;