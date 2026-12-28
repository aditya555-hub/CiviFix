

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./page.css";

function ReportIssue() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Road");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  function handleImageChange(e) {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Error: Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setMessage("Error: Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(selectedFile);
    setImagePreview(URL.createObjectURL(selectedFile));
    setMessage("");
  }

  function removeImage() {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(null);
    setImagePreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to submit a complaint.");
      navigate("/login");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("location", location);

    if (image) {
      formData.append("image", image);
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "https://civicfix-backend-56vr.onrender.com/api/complaints",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setMessage("Your complaint has been submitted successfully!");

      setTitle("");
      setDescription("");
      setCategory("Road");
      setLocation("");

      removeImage();

    } catch (error) {
      setMessage("Error: " + error.message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <div className="form-card">

        <h1>Report an Issue</h1>

        <p className="form-subtitle">
          Help make your city cleaner, safer and better.
          Report a local problem and help us improve your community.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Issue Title</label>
            <input
              type="text"
              placeholder="Example: Road damage near market"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label>Issue Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Road">Road Problem</option>
              <option value="Water">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Garbage">Garbage Collection</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Issue Description</label>
            <textarea
              placeholder="Explain the problem in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="Enter the problem location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Upload Issue Image</label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={handleImageChange}
            />

            <p style={{ fontSize: "12px", color: "#64748b", marginTop: "8px" }}>
              Accepted formats: JPG, PNG, WEBP. Maximum size: 5 MB.
            </p>
          </div>

          {imagePreview && (
            <div className="image-preview">
              <img
                src={imagePreview}
                alt="Complaint Preview"
                style={{
                  width: "100%",
                  maxWidth: "300px",
                  marginTop: "10px",
                  borderRadius: "10px"
                }}
              />

              <button
                type="button"
                onClick={removeImage}
                style={{
                  display: "block",
                  marginTop: "10px",
                  marginBottom: "20px",
                  padding: "8px 14px",
                  background: "#ef4444",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "7px",
                  cursor: "pointer"
                }}
              >
                Remove Image
              </button>
            </div>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>

        </form>

        {message && (
          <div className={
            message.startsWith("Error:")
              ? "error-message"
              : "success-message"
          }>
            {message}
          </div>
        )}

      </div>
    </div>
  );
}

export default ReportIssue;
