
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./Page.css";

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchComplaint() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          `https://civicfix-backend-56vr.onrender.com/api/complaints/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch complaint");
        }

        setComplaint(data.complaint);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchComplaint();
  }, [id, navigate]);

  if (loading) {
    return <div className="page-container">Loading complaint details...</div>;
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="form-card">
          <h1>Something went wrong</h1>
          <p className="error-message">{error}</p>
          <Link to="/dashboard">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

 if (!complaint) {
  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Complaint Not Found</h1>
        <p>
          We could not find this complaint. Please return to the dashboard.
        </p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  );
}

  return (
    <div className="page-container">
      <div className="form-card">

        <h1>Complaint Details</h1>

        <p className="form-subtitle">
          Complete information about the reported issue.
        </p>

        <div className="form-group">
          <label>Issue Title</label>
          <p>{complaint.title}</p>
        </div>

        <div className="form-group">
          <label>Description</label>
          <p>{complaint.description}</p>
        </div>

        <div className="form-group">
          <label>Category</label>
          <p>{complaint.category}</p>
        </div>

        <div className="form-group">
          <label>Location</label>
          <p>{complaint.location}</p>
        </div>

        <div className="form-group">
          <label>Status</label>
          <p>{complaint.status}</p>
        </div>

        <div className="form-group">
          <label>Submitted On</label>
          <p>
            {new Date(complaint.createdAt).toLocaleString()}
          </p>
        </div>

        {complaint.user && (
          <div className="form-group">
            <label>Reported By</label>
            <p>{complaint.user.name}</p>
          </div>
        )}

        {complaint.imageUrl && (
          <div className="form-group">
            <label>Issue Image</label>
            <img
              src={complaint.imageUrl}
              alt="Reported issue"
              style={{
                width: "100%",
                maxWidth: "400px",
                borderRadius: "10px"
              }}
            />
          </div>
        )}

        <Link
          to="/dashboard"
          className="hero-btn"
          style={{ display: "inline-block", marginTop: "15px" }}
        >
          Back to Dashboard
        </Link>

      </div>
    </div>
  );
}

export default ComplaintDetails;
