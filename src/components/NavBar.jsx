import { Home, Users, CircleUserRound, BookOpen, ShoppingBag } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import "../styles/navbar.css";

export default function NavBar() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/signin", { replace: true });
  }

  return (
    <nav className="squad-navbar">
      <div className="squad-logo" onClick={() => navigate("/dashboard")}>
        Squad<span>Up</span>
      </div>

      <div className="squad-nav-links">
        <LanguageSwitcher />
        <NavLink to="/dashboard" end>
          <Home size={19} />
          {t("nav.home")}
        </NavLink>

        <NavLink to="/groups">
          <Users size={19} />
          {t("nav.groups")}
        </NavLink>

        <NavLink to="/courses"><BookOpen size={19} />{t("nav.courses")}</NavLink>
        <NavLink to="/shop"><ShoppingBag size={19} />{t("nav.shop")}</NavLink>
        <NavLink to="/profile">
          <CircleUserRound size={19} />
          {t("nav.profile")}
        </NavLink>

        <button className="squad-logout" onClick={handleSignOut}>
          <LogOut size={19} />
          {t("auth.signOut")}
        </button>
      </div>
    </nav>
  );
}
