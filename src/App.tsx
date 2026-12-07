import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import { useLanguage } from "./contexts/LanguageContext";

function CookieBanner() {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("murmur-cookie-ok")) {
      const timer = setTimeout(() => setShow(true), 900);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!show) return null;

  const save = (value: "ok" | "no") => {
    localStorage.setItem("murmur-cookie-ok", value);
    setShow(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-label={t("legal.cookieTitle")}>
      <div>
        <strong>{t("legal.cookieTitle")}</strong>
        <p>
          {t("legal.cookieText")}{" "}
          <Link to="/privacy" className="cookie-more" onClick={() => setShow(false)}>
            {t("legal.more")}
          </Link>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" onClick={() => save("ok")}>
          {t("legal.accept")}
        </button>
        <button type="button" onClick={() => save("no")}>
          {t("legal.decline")}
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="site site--landing">
      <CookieBanner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Navigate to="/privacy" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
