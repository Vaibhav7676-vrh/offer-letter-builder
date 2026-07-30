import { useState } from "react";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    console.clear();

    console.log("Email:", email);
    console.log("Password:", password);

    try {
      const response = await api.post("/auth/login", {
        email: email.trim(),
        password: password.trim(),
      });

      console.log("LOGIN SUCCESS");
      console.log(response.data);

      localStorage.setItem("token", response.data.token);
localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);

window.location.href = "/dashboard";

      // Later we'll navigate to dashboard
      // navigate("/dashboard");

    } catch (error) {
      console.log("LOGIN FAILED");

      console.log(error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);

        alert(error.response.data.message);
      } else {
        alert("Cannot connect to server");
      }
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: 350,
          background: "#fff",
          padding: 30,
          borderRadius: 10,
          boxShadow: "0 0 10px rgba(0,0,0,.1)",
        }}
      >
        <h2>Offer Letter Builder</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 20,
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 15,
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            marginTop: 20,
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}