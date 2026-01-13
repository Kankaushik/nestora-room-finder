import Home from "./Home";
import AddRoom from "./AddRoom";
import Auth from "./Auth";
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import MyListings from "./MyListings";

function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (!user) {
    return <Auth onAuthSuccess={() => setPage("home")} />;
  }

  return (
    <div className="app-layout">
      <div className="header">
        <h1>Nestora</h1>
        <div>
          <button onClick={() => setPage("home")}>Explore</button>
          <button onClick={() => setPage("add")}>List Your Room</button>
          <button onClick={() => setPage("my")}>My Listings</button>
          <button onClick={() => supabase.auth.signOut()}>Logout</button>
        </div>
      </div>

      <main className="main-content">
        {page === "home" && (
          <div className="container">
            <Home />
          </div>
        )}

        {page === "my" && (
          <div className="container">
            <MyListings />
          </div>
        )}

        {page === "add" && <AddRoom />}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Nestora</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
