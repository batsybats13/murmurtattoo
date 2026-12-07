import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import "./Privacy.css";

type LegalSection = { heading: string; body: string };

export default function Privacy() {
  const { t } = useLanguage();
  const sections = t("legal.sections") as LegalSection[] | string;

  return (
    <div className="legal-page">
      <header className="legal-top">
        <Link to="/" className="legal-back">
          ← Mur Mur 13
        </Link>
      </header>

      <main className="legal-main">
        <p className="legal-kicker">{t("legal.updated")}</p>
        <h1>{t("legal.title")}</h1>
        <p className="legal-lead">{t("legal.lead")}</p>

        {Array.isArray(sections) &&
          sections.map((s) => (
            <section key={s.heading} className="legal-block">
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}

        <section className="legal-block">
          <h2>{t("legal.contactHeading")}</h2>
          <p>{t("legal.contactBody")}</p>
          <ul className="legal-contacts">
            <li>
              <a
                href="https://t.me/MurMur13tattoo"
                target="_blank"
                rel="noreferrer"
              >
                Telegram @MurMur13tattoo
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/murmur13tattoo/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram @murmur13tattoo
              </a>
            </li>
            <li>
              <a href="tel:+37378986338">+373 789 863 38</a>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
