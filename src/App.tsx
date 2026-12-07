import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";

function App() {
  const [showCookies, setShowCookies] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("murmur-cookie-ok")) {
      const t = setTimeout(() => setShowCookies(true), 1000);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <div className="site site--landing">
      {showCookies && (
        <div className="cookie-banner">
          <div>
            <strong>Использование cookies</strong>
            <p>
              Мы используем cookies для улучшения работы сайта и запоминания
              ваших предпочтений.
            </p>
          </div>
          <div className="cookie-actions">
            <button
              onClick={() => {
                localStorage.setItem("murmur-cookie-ok", "ok");
                setShowCookies(false);
              }}
            >
              Принять
            </button>
            <button onClick={() => setShowCookies(false)}>Отклонить</button>
          </div>
        </div>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
