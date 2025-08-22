import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Navbar.module.scss";

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  const handleLogoutClick = async () => {
    await handleLogout();
    navigate("/login");
  };

  // Check if user is authenticated (has a user object)
  const isAuthenticated = !!user;

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          TodoApp
        </Link>

        <div className={styles.navLinks}>
          {isAuthenticated ? (
            <>
              <Link to="/todos" className={styles.navLink}>
                Todos
              </Link>
              <Link to="/profile" className={styles.navLink}>
                Profile
              </Link>
              <div className={styles.userSection}>
                <span className={styles.userName}>
                  Welcome, {user?.name || user?.email || "User"}
                </span>
                <button
                  onClick={handleLogoutClick}
                  className={styles.logoutBtn}
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.navLink}>
                Login
              </Link>
              <Link to="/register" className={styles.navLink}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
