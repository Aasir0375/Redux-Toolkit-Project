import React from "react";
import styles from "../styles/Navbar.module.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../features/authSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(clearUser());
    navigate("/login");
  };

  return (
    <nav className={styles.navbarWrapper}>
      <div
        className={styles.logoSection}
        onClick={() => navigate("/")}
      >
        <div className={styles.logo}>📰</div>

        <div>
          <h1>OAK NEWS</h1>

          {user?.email && (
            <span className={styles.email}>
              {user.email}
            </span>
          )}
        </div>
      </div>

      <div className={styles.buttonWrapper}>
        {user?.email ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <button onClick={() => navigate("/login")}>Login</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;