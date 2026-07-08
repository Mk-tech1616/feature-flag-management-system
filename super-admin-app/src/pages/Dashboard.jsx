import { useEffect, useState } from "react";
import api from "../services/api";
import FeaturePage from "./FeaturePage";

function Dashboard({ onLogout }) {
  const [organizations, setOrganizations] = useState([]);
  const [name, setName] = useState("");
  const [showFeatures, setShowFeatures] = useState(false);

  const token = localStorage.getItem("token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchOrganizations = async () => {
    try {
      const res = await api.get("/organizations", authConfig);
      setOrganizations(res.data.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load organizations");
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const createOrganization = async () => {
    if (!name.trim()) {
      return alert("Enter organization name");
    }

    try {
      await api.post("/organizations", { name }, authConfig);
      setName("");
      fetchOrganizations();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create organization");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h1 className="mb-4">Super Admin Dashboard</h1>

        <div className="mb-4">
          <button className="btn btn-danger me-2" onClick={onLogout}>
            Logout
          </button>

          <button
            className="btn btn-success"
            onClick={() => setShowFeatures(!showFeatures)}
          >
            Manage Features
          </button>
        </div>

        <div className="input-group mb-4">
          <input
            className="form-control"
            placeholder="Organization Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button className="btn btn-primary" onClick={createOrganization}>
            Create Organization
          </button>
        </div>

        <h3>Organizations</h3>

        <ul className="list-group">
          {organizations.map((org) => (
            <li key={org._id} className="list-group-item">
              {org.name}
            </li>
          ))}
        </ul>

        {showFeatures && <FeaturePage />}
      </div>
    </div>
  );
}

export default Dashboard;