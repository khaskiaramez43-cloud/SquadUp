import { Home, Users, CircleUserRound } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogOut } from "lucide-react";
import "../styles/navbar.css";

export default function NavBar() {
  const navigate = useNavigate();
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
        <NavLink to="/dashboard" end>
          <Home size={19} />
          Home
        </NavLink>

        <NavLink to="/groups">
          <Users size={19} />
          Manage Your Groups
        </NavLink>

        <NavLink to="/profile">
          <CircleUserRound size={19} />
          Profile
        </NavLink>

        <button className="squad-logout" onClick={handleSignOut}>
          <LogOut size={19} />
          Sign Out
        </button>
      </div>
    </nav>
  );
}
