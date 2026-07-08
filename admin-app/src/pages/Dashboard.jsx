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

  const toggleFeature = async (feature) => {
    try {
      await api.put(
        `/features/${feature._id}`,
        { isEnabled: !feature.isEnabled },
        authConfig
      );

      fetchFeatures();
    } catch (error) {
      alert(error.response?.data?.message || "Toggle failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h1 className="mb-2">Organization Admin Dashboard</h1>

        <button className="btn btn-danger mb-4" onClick={onLogout}>
          Logout
        </button>

        <hr />

        <h3 className="mb-3">Feature Management</h3>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Organization</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {features.map((feature) => (
              <tr key={feature._id}>
                <td>{feature.name}</td>
                <td>{feature.description}</td>
                <td>{feature.organization?.name}</td>
                <td>
                  <span
                    className={`badge ${
                      feature.isEnabled ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {feature.isEnabled ? "Enabled" : "Disabled"}
                  </span>
                </td>
                <td>
                  <button
                    className={
                      feature.isEnabled
                        ? "btn btn-warning btn-sm"
                        : "btn btn-success btn-sm"
                    }
                    onClick={() => toggleFeature(feature)}
                  >
                    {feature.isEnabled ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;