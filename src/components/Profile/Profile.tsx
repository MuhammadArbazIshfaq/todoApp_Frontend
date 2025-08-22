import { useAuth } from "../../hooks/useAuth";
import styles from "./Profile.module.scss";

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.profile}>
      <div className={styles.container}>
        <h1>Profile</h1>
        <div className={styles.profileCard}>
          <h2>User Information</h2>
          <div className={styles.infoRow}>
            <label>Name:</label>
            <span>{user.name}</span>
          </div>
          <div className={styles.infoRow}>
            <label>Email:</label>
            <span>{user.email}</span>
          </div>
          <div className={styles.infoRow}>
            <label>User ID:</label>
            <span>{user.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
