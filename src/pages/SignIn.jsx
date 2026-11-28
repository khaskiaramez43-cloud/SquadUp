import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabase";
import LanguageSwitcher from "../components/LanguageSwitcher";

function SignIn() {
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSignIn(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword(
        {
          email,
          password,
        },
      );

      if (authError) {
        setError(authError.message);
        return;
      }

      if (data.user) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message || "auth.error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signin-page">
      <div className="auth-language">
        <LanguageSwitcher />
      </div>

      <form className="signin-form" onSubmit={handleSignIn}>
        <h1>{t("auth.signIn")}</h1>

        <label htmlFor="email">{t("auth.email")}</label>

        <input
          id="email"
          type="email"
          placeholder={t("auth.enterEmail")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">{t("auth.password")}</label>

        <input
          id="password"
          type="password"
          placeholder={t("auth.enterPassword")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error-message">{t(error)}</p>}

        <button type="submit" disabled={loading}>
          {loading ? t("auth.signingIn") : t("auth.signIn")}
        </button>

        <Link to="/signup">
          {t("auth.noAccount")} {t("auth.signUp")}
        </Link>

        <Link to="/">{t("auth.backHome")}</Link>
      </form>
    </div>
  );
}

export default SignIn;
