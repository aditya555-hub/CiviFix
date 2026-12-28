
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  // Fetch complaints
  async function fetchComplaints() {
    try {
      if (!token) {
        navigate("/login");
        return;
      }

      setError("");

      const response = await fetch(
        "https://civicfix-backend-56vr.onrender.com/api/complaints",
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
        throw new Error(data.message || "Failed to fetch complaints");
      }

      setComplaints(data.complaints || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Update complaint status - Admin only
  async function handleStatusChange(id, newStatus) {
    try {
      setUpdatingId(id);
      setError("");

      const response = await fetch(
        `https://civicfix-backend-56vr.onrender.com/api/complaints/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status");
      }

      setComplaints((previous) =>
        previous.map((item) =>
          item._id === id ? data.complaint : item
        )
      );

    } catch (error) {
      setError(error.message);
    } finally {
      setUpdatingId(null);
    }
  }

  // Delete complaint - Admin only
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setError("");

      const response = await fetch(
        `https://civicfix-backend-56vr.onrender.com/api/complaints/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete complaint");
      }

      setComplaints((previous) =>
        previous.filter((item) => item._id !== id)
      );

      alert("Complaint deleted successfully!");

    } catch (error) {
      setError(error.message);
    } finally {
      setDeletingId(null);
    }
  }

  // Search and Filter Logic
  const filteredComplaints = complaints.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (item.title || "").toLowerCase().includes(search) ||
      (item.location || "").toLowerCase().includes(search);

    const matchesCategory =
      categoryFilter === "All" ||
      item.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Dashboard statistics
  const stats = [
    {
      title: "Total Complaints",
      count: complaints.length,
      color: "blue"
    },
    {
      title: "Pending",
      count: complaints.filter(
        (item) => item.status === "Pending"
      ).length,
      color: "orange"
    },
    {
      title: "In Progress",
      count: complaints.filter(
        (item) => item.status === "In Progress"
      ).length,
      color: "purple"
    },
    {
      title: "Resolved",
      count: complaints.filter(
        (item) => item.status === "Resolved"
      ).length,
      color: "green"
    }
  ];

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome, {user?.name || "User"}!
            {isAdmin ? " Admin Dashboard" : " CivicFix Overview"}
          </p>
        </div>
      </div>

      {loading && <p>Loading complaints...</p>}

      {error && (
        <p className="error-message">
          Error: {error}
        </p>
      )}

      {!loading && (
        <>
          {/* Statistics */}
          <div className="stats-grid">
            {stats.map((item) => (
              <div
                className={`stat-card ${item.color}`}
                key={item.title}
              >
                <h3>{item.title}</h3>
                <h2>{item.count}</h2>
              </div>
            ))}
          </div>

          {/* Complaints Section */}
          <div className="complaints-section">
            <h2>Recent Complaints</h2>

            {/* Search and Filters */}
            <div className="filter-container">

              <input
                type="text"
                placeholder="Search by issue or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Road">Road</option>
                <option value="Water">Water</option>
                <option value="Electricity">Electricity</option>
                <option value="Garbage">Garbage</option>
                <option value="Other">Other</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
              
            </div>

            {/* Complaints Table */}
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Issue</th>
                    <th>Image</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Status</th>

                    {isAdmin && (
                      <>
                        <th>Update Status</th>
                        <th>Action</th>
                      </>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {filteredComplaints.length > 0 ? (
                    filteredComplaints.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <Link
                            to={`/complaints/${item._id}`}
                            className="details-link"
                          >
                            {item.title}
                          </Link>
                        </td>

                        <td>
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt="Complaint"
                              style={{
                                width: "80px",
                                height: "60px",
                                objectFit: "cover",
                                borderRadius: "8px"
                              }}
                            />
                          ) : (
                            "No Image"
                          )}
                        </td>

                        <td>{item.category}</td>
                        <td>{item.location}</td>

                        <td>
                          <span
                            className={`status ${item.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {item.status}
                          </span>
                        </td>

                        {isAdmin && (
                          <>
                            <td>
                              <select
                                className="status-select"
                                value={item.status}
                                disabled={updatingId === item._id}
                                onChange={(e) =>
                                  handleStatusChange(
                                    item._id,
                                    e.target.value
                                  )
                                }
                              >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                              </select>
                            </td>

                            <td>
                              <button
                                className="delete-btn"
                                onClick={() => handleDelete(item._id)}
                                disabled={deletingId === item._id}
                              >
                                {deletingId === item._id
                                  ? "Deleting..."
                                  : "Delete"}
                              </button>
                            </td>
                          </>
                        )}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={isAdmin ? 7 : 5}>
                        No complaints found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
