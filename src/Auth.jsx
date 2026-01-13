import { useState } from "react";
import { supabase } from "./supabaseClient";

function Auth({ onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    let result;
    if (isLogin) {
      result = await supabase.auth.signInWithPassword({
        email,
        password,
      });
    } else {
      result = await supabase.auth.signUp({
        email,
        password,
      });
    }

    if (result.error) {
      setError(result.error.message);
    } else {
      onAuthSuccess();
    }
  };

  return (
    <div className="addroom-page">
      <div className="addroom-card">
        <h2>{isLogin ? "Login" : "Create account"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit">{isLogin ? "Login" : "Sign up"}</button>
        </form>

        <p style={{ marginTop: "16px", fontSize: "14px" }}>
          {isLogin ? "No account?" : "Already have an account?"}{" "}
          <span
            style={{ color: "var(--accent)", cursor: "pointer" }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Auth;
