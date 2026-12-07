import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import "./LanguageSwitcher.css";

const languages = [
  { code: "ru" as const, display: "RU" },
  { code: "ro" as const, display: "RO" },
  { code: "en" as const, display: "EN" },
];

type Props = {
  variant?: "dropdown" | "inline";
  onPick?: () => void;
};

export default function LanguageSwitcher({
  variant = "dropdown",
  onPick,
}: Props) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "dropdown") return;
    const onOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [variant]);

  const pick = (code: (typeof languages)[number]["code"]) => {
    setLanguage(code);
    setIsOpen(false);
    onPick?.();
  };

  if (variant === "inline") {
    return (
      <div
        className="language-switcher language-switcher--inline"
        role="group"
        aria-label="Language"
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            className={`language-inline-btn ${
              language === lang.code ? "is-active" : ""
            }`}
            aria-pressed={language === lang.code}
            onClick={() => pick(lang.code)}
          >
            {lang.display}
          </button>
        ))}
      </div>
    );
  }

  const current =
    languages.find((l) => l.code === language) || languages[0];

  return (
    <div
      className={`language-switcher ${isOpen ? "is-open" : ""}`}
      ref={dropdownRef}
    >
      <button
        type="button"
        className="language-switcher-button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Switch language"
        aria-expanded={isOpen}
      >
        <span className="language-circle">{current.display}</span>
        <svg
          className={`language-arrow ${isOpen ? "open" : ""}`}
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden
        >
          <path
            d="M2 4L6 8L10 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {isOpen && (
        <div className="language-dropdown" role="listbox">
          {languages
            .filter((l) => l.code !== language)
            .map((lang) => (
              <button
                key={lang.code}
                type="button"
                className="language-option"
                role="option"
                onClick={() => pick(lang.code)}
              >
                {lang.display}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
