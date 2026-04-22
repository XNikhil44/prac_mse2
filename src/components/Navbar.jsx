import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.nav}>
      <h3>MERN App</h3>

      <div>
        {!token ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/" style={styles.link}>Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={styles.btn}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  nav: {
    width: "100%",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    background: "rgba(0,0,0,0.3)",
    color: "#fff",
    position: "fixed",
    top: 0,
  },
  link: {
    color: "#fff",
    marginRight: "15px",
    textDecoration: "none",
  },
  btn: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Navbar;