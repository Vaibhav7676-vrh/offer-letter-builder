import { Link } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: 40 }}>
      <h1>Offer Letter Builder</h1>

      <h3>
        Welcome {user?.name || "User"} 👋
      </h3>

      <hr />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,250px)",
          gap: 20,
          marginTop: 30,
        }}
      >
        <Link to="/candidates">
          <button
            style={{
              width: "250px",
              height: "100px",
              fontSize: "20px",
            }}
          >
            Candidates
          </button>
        </Link>

        <Link to="/templates">
          <button
            style={{
              width: "250px",
              height: "100px",
              fontSize: "20px",
            }}
          >
            Templates
          </button>
        </Link>

        <Link to="/offers">
          <button
            style={{
              width: "250px",
              height: "100px",
              fontSize: "20px",
            }}
          >
            Generate Offer
          </button>
        </Link>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          style={{
            width: "250px",
            height: "100px",
            fontSize: "20px",
            background: "#ff5555",
            color: "white",
          }}

        >
          Logout
        </button>
        <Link to="/offers/history">
  <button
    style={{
      width: "250px",
      height: "100px",
      fontSize: "20px",
    }}
  >
    Offer History
  </button>
</Link>
      </div>
    </div>
  );
}
