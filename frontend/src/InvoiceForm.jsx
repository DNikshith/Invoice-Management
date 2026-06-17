
import React, { useEffect, useState } from "react";
import axios from "axios";
export default function InvoiceForm({
  selectedInvoice,
  refreshInvoices,
  clearSelection,
  token
}) {
  const [form, setForm] = useState({
    customerName: "",
    amount: "",
    date: "",
    status: ""
  });
  const [error, setError] = useState("");

  const url = "http://localhost:5000/api/invoices";
  useEffect(() => {
    if (selectedInvoice) {
      setForm({
        customerName: selectedInvoice.customerName ?? "",
        amount: selectedInvoice.amount ?? "",
        date: selectedInvoice.date ?? "",
        status: selectedInvoice.status ?? ""
      });
    } else {
      setForm({ customerName: "", amount: "", date: "", status: "" });
    }
    setError("");
  }, [selectedInvoice]);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!form.customerName.trim()) return "Customer name is required";
    if (form.amount === "" || Number(form.amount) <= 0) return "Amount must be a positive number";
    if (!form.date) return "Date is required";
    if (!form.status) return "Status is required";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const msg = validate();
    if (msg) return setError(msg);

    const config = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : undefined;

    try {
      if (selectedInvoice?._id) {
        await axios.put(`${url}/${selectedInvoice._id}`, form, config);
        refreshInvoices();
        clearSelection();
      } else {
        await axios.post(url, form, config);
        refreshInvoices();
        setForm({ customerName: "", amount: "", date: "", status: "" });
      }
    } catch (err) {
      const apiErr =
        err?.response?.data?.error ||
        err?.message ||
        "Something went wrong. Please try again.";
      setError(apiErr);
    }
  };

  const isEditing = Boolean(selectedInvoice);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={onChange}
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={onChange}
          min="0"
          step="0.01"
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={onChange}
          required
        />

        <select
          name="status"
          value={form.status}
          onChange={onChange}
          required
        >
          <option value="">Select Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>

        {error && (
          <div style={{ marginTop: 8, color: "#b91c1c", fontWeight: 600 }}>
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <button type="submit">
            {isEditing ? "Update" : "Add"} Invoice
          </button>
          {isEditing && (
            <button type="button" onClick={clearSelection}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
