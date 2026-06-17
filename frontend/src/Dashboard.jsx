import React, { useEffect, useMemo, useState, useContext } from "react";
import axios from "axios";
import InvoiceForm from "./InvoiceForm";
import InvoiceTable from "./InvoiceTable";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [filter, setFilter] = useState("all");
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const doLogout = () => {
    logout(); 
    navigate("/login");
  };


  const api = axios.create({
    baseURL: "http://localhost:5000/api/invoices",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });


  const fetchInvoices = async () => {
    try {
      const res = await api.get("/");
      setInvoices(res.data);
    } catch (err) {
      console.error("Error fetching invoices:", err);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [token]);

  // Edit invoice handler
  const handleEdit = (invoice) => setSelectedInvoice(invoice);

  // Delete invoice handler
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      try {
        await api.delete(`/${id}`);
        fetchInvoices();
      } catch (err) {
        console.error("Error deleting invoice:", err);
      }
    }
  };

  const clearSelection = () => setSelectedInvoice(null);

  // Summary counts
  const totalAmount = useMemo(
    () => invoices.reduce((sum, inv) => sum + Number(inv.amount || 0), 0),
    [invoices]
  );
  const paidCount = useMemo(
    () => invoices.filter((i) => i.status === "Paid").length,
    [invoices]
  );
  const pendingCount = useMemo(
    () => invoices.filter((i) => i.status === "Pending").length,
    [invoices]
  );
  const overdueCount = useMemo(
    () => invoices.filter((i) => i.status === "Overdue").length,
    [invoices]
  );

  const filteredInvoices = useMemo(() => {
    if (["all", "totalInvoices", "totalAmount"].includes(filter)) return invoices;
    const key = filter.toLowerCase();
    return invoices.filter(
      (i) => String(i.status || "").toLowerCase() === key
    );
  }, [filter, invoices]);

  const setExclusiveFilter = (value) =>
    setFilter((cur) => (cur === value ? "all" : value));

  return (
    <div className="app-container">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            width: "100%",
            fontWeight: "700",
            fontSize: "1.8rem",
          }}
        >
          Invoice Management Dashboard
        </h1>

        <button
          onClick={doLogout}
          style={{
            position: "absolute",
            right: "0",
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            padding: "8px 14px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Logout
        </button>
      </div>
      <div className="summary">
        <div
          className={`summary-box ${
            filter === "totalInvoices" ? "active" : ""
          }`}
          onClick={() => setExclusiveFilter("totalInvoices")}
        >
          <h3>Total Invoices</h3>
          <p>{invoices.length}</p>
        </div>
        <div
          className={`summary-box ${filter === "totalAmount" ? "active" : ""}`}
          onClick={() => setExclusiveFilter("totalAmount")}
        >
          <h3>Total Amount</h3>
          <p>{totalAmount}</p>
        </div>
        <div
          className={`summary-box ${filter === "paid" ? "active" : ""}`}
          onClick={() => setExclusiveFilter("paid")}
        >
          <h3>Paid</h3>
          <p>{paidCount}</p>
        </div>
        <div
          className={`summary-box ${filter === "pending" ? "active" : ""}`}
          onClick={() => setExclusiveFilter("pending")}
        >
          <h3>Pending</h3>
          <p>{pendingCount}</p>
        </div>
        <div
          className={`summary-box ${filter === "overdue" ? "active" : ""}`}
          onClick={() => setExclusiveFilter("overdue")}
        >
          <h3>Overdue</h3>
          <p>{overdueCount}</p>
        </div>
      </div>

     
      <div className="dashboard">

        <div>
          <h2>{selectedInvoice ? "Edit Invoice" : "Add Invoice"}</h2>
          <InvoiceForm
            selectedInvoice={selectedInvoice}
            refreshInvoices={fetchInvoices}
            clearSelection={clearSelection}
            token={token}
          />
        </div>

      
        <div>
          <h2>Invoices</h2>
          <div className="table-container">
            <InvoiceTable
              invoices={filteredInvoices}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
