import { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [users, setUsers] = useState([]);

  const handleSubmit = async () => {
    await axios.post(
      "http://localhost:8080/app/users",
      { name, password },
      { withCredentials: true }
    );
    fetchUsers();
  };

  const handleLoginSubmit = async () => {
    await axios.post(
      "http://localhost:8080/app/login",
      { name: loginName, password: loginPassword },
      { withCredentials: true }
    );
  };
  const handleLogoutSubmit = async () => {
    setUsers([])
    await axios.get(
      "http://localhost:8080/app/logout",
      { withCredentials: true }
    );
  };

  const fetchUsers = async () => {
    const res = await axios.get(
      "http://localhost:8080/app/users",
      { withCredentials: true }
    );
    setUsers(res.data.data);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        
        {/* Login Card */}
        <div style={styles.card}>
          <h2 style={styles.heading}>Login</h2>
          <input
            style={styles.input}
            placeholder="Username"
            onChange={(e) => setLoginName(e.target.value)}
          />
          <input
            type="password"
            style={styles.input}
            placeholder="Password"
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <button style={styles.primaryBtn} onClick={handleLoginSubmit}>
            Login
          </button>
          <button style={styles.primaryBtn} onClick={handleLogoutSubmit}>
            Logout
          </button>
        </div>

        {/* Register Card */}
        <div style={styles.card}>
          <h2 style={styles.heading}>Register</h2>
          <input
            style={styles.input}
            placeholder="Username"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="password"
            style={styles.input}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button style={styles.primaryBtn} onClick={handleSubmit}>
            Submit
          </button>

          <button style={styles.secondaryBtn} onClick={fetchUsers}>
            Show Users
          </button>

          <div style={styles.userList}>
            {users.map((user, index) => (
              <div key={index} style={styles.userItem}>
                {user.name} - {user.password}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    display: "flex",
    gap: "40px",
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    width: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  heading: {
    margin: 0,
    textAlign: "center",
    color: "#333",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  primaryBtn: {
    padding: "10px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  secondaryBtn: {
    padding: "8px",
    backgroundColor: "#eee",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  userList: {
    marginTop: "10px",
    maxHeight: "150px",
    overflowY: "auto",
  },
  userItem: {
    padding: "6px",
    background: "#f5f5f5",
    borderRadius: "4px",
    fontSize: "13px",
  },
};

export default App;