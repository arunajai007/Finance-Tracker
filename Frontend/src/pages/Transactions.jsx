import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import "../styles/transactions.css";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/transactions", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setTransactions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="transactions">

        <h1>Transactions</h1>

        {transactions.length === 0 ? (
          <p className="empty">No transactions found</p>
        ) : (
          transactions.map((txn) => {

            const dateObj = new Date(txn.date);

            const formattedDate = dateObj.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            });

            const formattedTime = dateObj.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit"
            });

            return (
              <div key={txn._id} className="txn-row">

                <div className="left">

                  <span className="category">
                    {txn.category}
                  </span>

                  <span className="datetime">
                    {formattedDate} • {formattedTime}
                  </span>

                  <span className="type">
                    {txn.type}
                  </span>

                </div>

                <div
                  className={`amount ${
                    txn.type === "income" ? "green" : "red"
                  }`}
                >
                  {txn.type === "income" ? "+" : "-"}₹{txn.amount}
                </div>

              </div>
            );
          })
        )}

      </div>
    </div>
  );
};

export default Transactions;