import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Login.module.scss"; // ✅ Using modular SCSS
import { useNavigate } from "react-router-dom"; // 👈 add thi   s

const Login = () => {
  const { handleLogin, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // 👈 add this

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await handleLogin(email, password);
    console.log("Login success:", success);
    if (success) {
      console.log("Navigating to /home");
      navigate("/home"); // 👈 auto redirect after login
    } else {
      console.log("Login failed");
    }
  };

  return (
    <div className={styles.login}>
      <h2 className={styles.title}>Login</h2>
      <form onSubmit={onSubmit} className={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
        />
        <button type="submit" disabled={loading} className={styles.button}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};

export default Login;
