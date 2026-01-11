import Home from "./Home";
import AddRoom from "./AddRoom";
import { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <div style={{ padding: "10px" }}>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("add")}>Add Room</button>
      </div>

      {page === "home" ? <Home /> : <AddRoom />}
    </div>
  );
}

export default App;
