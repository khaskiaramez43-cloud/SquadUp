import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Dashboard() {
  const navigate = useNavigate();

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/signin");
  }

  return (
    <div>
      <h1>Welcome to SquadUp Dashboard!</h1>

      <p>You have successfully signed in.</p>

      <button onClick={handleSignOut}>Sign Out</button>
    </div>
  );
}

export default Dashboard;
