
import React from "react";

function InvoiceTable({ invoices, onEdit, onDelete }) {
  if (!invoices || invoices.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "1rem", color: "#555" }}>
        No invoices available.
      </div>
    );
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv._id}>
              <td>{inv.customerName}</td>
              <td>{inv.amount}</td>
              <td>{inv.date}</td>
              <td>{inv.status}</td>
              <td>
                <button className="edit" onClick={() => onEdit(inv)}>
                  Edit
                </button>
                <button className="delete" onClick={() => onDelete(inv._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InvoiceTable;
