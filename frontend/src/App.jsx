import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import ContactUs from "./components/ContactUs";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Registration from "./components/Registration";
import AddNews from "./components/AddNews";
import DeleteNews from "./components/DeleteNews";
import UpdateNews from "./components/UpdateNews";

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage once
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const isAdmin = user?.role === "admin";

  return (
    <BrowserRouter>
      <Header />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />

        {/* Protected route */}
        <Route
          path="/add-news"
          element={
            isAdmin ? <AddNews /> : <Navigate to="/" />
          }
        />
        <Route path="/delete-news"
        element={
          isAdmin ? <DeleteNews /> : <Navigate to="/" />
        }
        />
        <Route path="/update-news"
        element={
          isAdmin ? <UpdateNews /> : <Navigate to="/"/>
        }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
