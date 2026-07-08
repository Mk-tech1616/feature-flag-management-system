import { useEffect, useState } from "react";
import api from "../services/api";

function FeaturePage() {
  const [features, setFeatures] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [organizationId, setOrganizationId] = useState("");

  const token = localStorage.getItem("token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchFeatures = async () => {
    const res = await api.get("/features", authConfig);
    setFeatures(res.data.data);
  };

  const fetchOrganizations = async () => {
    const res = await api.get("/organizations", authConfig);
    setOrganizations(res.data.data);
  };

  useEffect(() => {
    fetchFeatures();
    fetchOrganizations();
  }, []);

  const createFeature = async () => {
    if (!name.trim() || !description.trim() || !organizationId) {
      return alert("Please fill all fields");
    }

    await api.post(
      "/features",
      { name, description, organizationId },
      authConfig
    );

    setName("");
    setDescription("");
    setOrganizationId("");
    fetchFeatures();
  };

  const toggleFeature = async (feature) => {
    await api.put(
      `/features/${feature._id}`,
      { isEnabled: !feature.isEnabled },
      authConfig
    );

    fetchFeatures();
  };

  const deleteFeature = async (featureId) => {
    if (!window.confirm("Are you sure you want to delete this feature?")) {
      return;
    }

    await api.delete(`/features/${featureId}`, authConfig);
    fetchFeatures();
  };

  return (
    <div className="mt-5">
      <hr />

      <h2 className="mb-4">Feature Management</h2>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Organization</th>
            <th>Status</th>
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
                  } me-2`}
                >
                  {feature.isEnabled ? "Enabled" : "Disabled"}
                </span>

                <button
                  className={`btn btn-sm ${
                    feature.isEnabled ? "btn-warning" : "btn-success"
                  }`}
                  onClick={() => toggleFeature(feature)}
                >
                  {feature.isEnabled ? "Disable" : "Enable"}
                </button>

                <button
                  className="btn btn-sm btn-danger ms-2"
                  onClick={() => deleteFeature(feature._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr className="my-5" />

      <h3>Create New Feature</h3>

      <input
        className="form-control mb-3"
        placeholder="Feature Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        className="form-select mb-3"
        value={organizationId}
        onChange={(e) => setOrganizationId(e.target.value)}
      >
        <option value="">Select Organization</option>
        {organizations.map((org) => (
          <option key={org._id} value={org._id}>
            {org.name}
          </option>
        ))}
      </select>

      <button className="btn btn-primary" onClick={createFeature}>
        Create Feature
      </button>
    </div>
  );
}

export default FeaturePage;