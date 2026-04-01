import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="nav-left" onClick={() => navigate("/")}>
        Finance Tracker
      </div>

      <div className="nav-right">
        <button onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

        <button onClick={()=> navigate("/transactions")}>
          Transactions
        </button>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;