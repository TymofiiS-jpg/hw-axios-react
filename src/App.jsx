import { useState } from "react";
import UserProfile from "./assets/components/UserProfile";
import "./App.css";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Random user</h1>
      <UserProfile />
    </div>
  );
}

export default App;
