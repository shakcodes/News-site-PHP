import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Sync user from localStorage on route change
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null); // force UI update
  };

  const isLoggedIn = !!user;
  const isAdmin = user?.role === "admin";

  return (
    <div className="flex flex-wrap justify-between items-center p-2 h-[8vh] bg-black text-white">
      <h1 className="text-3xl pl-4">News</h1>

      <ul className="flex gap-8 mr-4">

        {/* Guest menu */}
        {!isLoggedIn && (
          <>
            <li className="nav-item">
              <Link to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/contact">Contact Us</Link>
            </li>

            <li className="nav-item">
              <Link to="/login">Login</Link>
            </li>
          </>
        )}

        {/* Logged-in menu */}
        {isLoggedIn && (
          <>
            <li
              className="nav-item cursor-pointer text-red-400"
              onClick={logout}
            >
              Logout
            </li>

            {/* Admin-only */}
            {isAdmin && (
              <>
                <li className="nav-item">
                  <Link to="/add-news">Add News</Link>
                </li>

                <li className="nav-item">
                  <Link to="/delete-news">Delete News</Link>
                </li>

                <li className="nav-item">
                  <Link to="/update-news">Update News</Link>
                </li>
              </>
            )}
          </>
        )}

      </ul>
    </div>
  );
}

export default Header;
