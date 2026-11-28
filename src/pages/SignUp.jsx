import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabase";
import LanguageSwitcher from "../components/LanguageSwitcher";

function SignUp() {
  const { t } = useTranslation();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp(e) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
          },
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      if (data.user) {
        setSuccess(data.session ? "auth.accountCreated" : "auth.confirmEmail");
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

      <form className="signin-form" onSubmit={handleSignUp}>
        <h1>{t("auth.createAccount")}</h1>

        <label htmlFor="username">{t("auth.username")}</label>

        <input
          id="username"
          type="text"
          placeholder={t("auth.enterUsername")}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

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
          placeholder={t("auth.createPassword")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        {error && <p className="error-message">{t(error)}</p>}

        {success && <p className="success-message">{t(success)}</p>}

        <button type="submit" disabled={loading}>
          {loading ? t("auth.creatingAccount") : t("auth.signUp")}
        </button>

        <Link to="/signin">
          {t("auth.haveAccount")} {t("auth.signIn")}
        </Link>

        <Link to="/">{t("auth.backHome")}</Link>
      </form>
    </div>
  );
}

export default SignUp;
