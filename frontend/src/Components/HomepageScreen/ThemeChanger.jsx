import React, { useEffect, useState } from "react";

function ThemeToggle() {

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="toggleWrapper">
      <input
        type="checkbox"
        id="themeToggle"
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
      />
      <label htmlFor="themeToggle" className="toggle">
        <span className="icon sun">☀️</span>
        <span className="icon moon">🌙</span>
      </label>
    </div>
  );
}

export default ThemeToggle;
