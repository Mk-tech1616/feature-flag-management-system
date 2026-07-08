import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard({ onLogout }) {
  const [features, setFeatures] = useState([]);

  const token = localStorage.getItem("token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchFeatures = async () => {
    try {
      const res = await api.get("/features", authConfig);
      setFeatures(res.data.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load features");
    }
  };

  useEffect(() => {
    fetchFeatures();
  }, []);

  const enabledFeatures = features.filter((feature) => feature.isEnabled);

  const chatSupport = enabledFeatures.find(
    (feature) => feature.name === "Chat Support"
  );

  const darkMode = enabledFeatures.find(
    (feature) => feature.name === "Dark Mode"
  );

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h1>User Dashboard</h1>

        <button className="btn btn-danger mb-4" onClick={onLogout}>
          Logout
        </button>

        <h3>Available Features</h3>

        {enabledFeatures.length === 0 && (
          <p className="text-muted">No enabled features available.</p>
        )}

        <div className="row">
          {enabledFeatures.map((feature) => (
            <div className="col-md-4 mb-3" key={feature._id}>
              <div className="card border-success">
                <div className="card-body">
                  <h5>{feature.name}</h5>
                  <p>{feature.description}</p>
                  <span className="badge bg-success">Enabled</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <hr />

        <h3>Feature Flag Demo UI</h3>

        {chatSupport && (
          <button className="btn btn-success me-2">
            💬 Open Chat Support
          </button>
        )}

        {darkMode && (
          <div className="alert alert-dark mt-3">
            🌙 Dark Mode Feature Enabled
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;