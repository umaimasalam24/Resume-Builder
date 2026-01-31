import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Resume from "./pages/resume";
import Tempone from "./pages/Templates/templateone";
import Temptwo from "./pages/Templates/templatetwo";
import TempThree from "./pages/Templates/templatethree";
import Template from "./pages/Templates/Template";
import TemplateOneContainer from "./pages/Templates/TemplateOneContainer";



export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };
  const handleSave = async () => {
  await setDoc(doc(db, "resumes", "unique_resume_id"), data);
  alert("Resume saved!");
};

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-blue-100 transition-colors duration-500">

        {/* Navbar */}
        <nav className="bg-blue-600 dark:bg-black shadow-md sticky top-0 z-50 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center py-4">

              {/* Logo */}
              <Link
                to="/home"
                className="text-2xl font-bold text-white dark:text-blue-400 transition"
              >
                DevCV Builder
              </Link>

              {/* Links */}
              <div className="hidden md:flex space-x-8 font-medium text-white dark:text-blue-300">
                <Link className="hover:text-blue-200 dark:hover:text-blue-400 transition" to="/home">
                  Home
                </Link>
                <Link className="hover:text-blue-200 dark:hover:text-blue-400 transition" to="/login">
                  Login
                </Link>
                <Link className="hover:text-blue-200 dark:hover:text-blue-400 transition" to="/signup">
                  Signup
                </Link>
                <Link className="hover:text-blue-200 dark:hover:text-blue-400 transition" to="/templates">
                  Templates
                </Link>
              </div>
              <button onClick={handleSave}
  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
>
  Save Resume
</button>

              {/* Right Controls */}
              <div className="flex items-center space-x-4">

                {/* Toggle */}
                <button
                  onClick={toggleTheme}
                  className="w-12 h-6 flex items-center bg-blue-300 dark:bg-blue-600 rounded-full p-1 transition duration-300"
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      darkMode ? "translate-x-6" : ""
                    }`}
                  />
                </button>

                {/* CTA */}
                <Link
                  to="/resume"
                  className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
                >
                  Create Resume
                </Link>
              </div>

            </div>
          </div>
        </nav>

        {/* Page Content */}
        <div className="p-6 transition-colors duration-500">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/home" element={<Home />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/templateone" element={<Tempone />} />
            <Route path="/templatetwo" element={<Temptwo />} />
            <Route path="/templatethree" element={<TempThree />} />
            <Route path="/templates" element={<Template />} />
            <Route path="/templateone" element={<TemplateOneContainer />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}
