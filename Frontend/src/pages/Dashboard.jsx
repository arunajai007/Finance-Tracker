import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: ""
  });

  const fetchSummary = async () => {
    const token = localStorage.getItem("token");

    const res = await API.get("/transactions/summary", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    setData(res.data);
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleAdd = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post("/transactions", form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchSummary();

      setForm({
        amount: "",
        type: "income",
        category: ""
      });

    } catch {
      alert("Failed to add transaction");
    }
  };

  if (!data) return <p className="loading">Loading...</p>;

  return (
    <div>
      <Navbar />

      <div className="dashboard">

        <h1 className="heading">Overview</h1>

        {/* ADD TRANSACTION */}
        <div className="transaction-box">
          <h2>Add Transaction</h2>

          <input
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <button onClick={handleAdd}>Add</button>
        </div>


        <div className="grid">

          <div className="card">
            <span className="label">Income</span>
            <p className="value green">₹{data.income}</p>
          </div>

          <div className="card">
            <span className="label">Expense</span>
            <p className="value red">₹{data.expense}</p>
          </div>

          <div className="card">
            <span className="label">Balance</span>
            <p className="value blue">₹{data.balance}</p>
          </div>

          <div className="card">
            <span className="label">Score</span>
            <p className="value yellow">{data.score}</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;