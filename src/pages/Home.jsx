import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher";

function Home() {
  const { t } = useTranslation();

  return (
    <div className="home">
      <header className="home-navbar">
        <Link to="/" className="home-logo" dir="ltr">
          Squad<span>Up</span>
          <span className="logo-dot">.</span>
        </Link>

        <nav className="home-buttons">
          <LanguageSwitcher />

          <Link to="/signin" className="signin-btn">
            {t("auth.signIn")}
          </Link>

          <Link to="/signup" className="signup-home-btn">
            {t("auth.signUp")}
          </Link>
        </nav>
      </header>

      <main className="home-hero">
        <div className="home-tag">{t("home.tag")}</div>

        <h1 className="home-title">{t("home.title")}</h1>

        <h2 className="home-subtitle">{t("home.subtitle")}</h2>

        <p className="home-description">
          {t("home.description1")}
          <br />
          {t("home.description2")}
        </p>

        <Link to="/signup" className="home-start-btn">
          {t("home.getStarted")}
          <ArrowRight size={21} />
        </Link>

        <p className="home-footer-text">{t("home.footer")}</p>
      </main>
    </div>
  );
}

export default Home;
