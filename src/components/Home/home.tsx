import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import styles from "./home.module.scss";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className={styles.home}>
      <div className={styles.container}>
        <h1 className={styles.title}>Welcome to your Todo App 🎉</h1>
        <p className={styles.subtitle}>
          Hello {user?.name || user?.email || "User"}! You are logged in
          successfully.
        </p>

        <div className={styles.actions}>
          <Link to="/todos" className={styles.actionButton}>
            📝 Manage Your Todos
          </Link>
          <Link to="/profile" className={styles.actionButton}>
            👤 View Profile
          </Link>
        </div>

        <div className={styles.features}>
          <h2>What you can do:</h2>
          <ul>
            <li>✅ Create and manage your todos</li>
            <li>📊 Track your progress</li>
            <li>👤 Manage your profile</li>
            <li>🔒 Your data is secure</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
