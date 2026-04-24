import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";
import "./EditJob.css"; // optional css

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    description: "",
    salary: "",
    location: "",
  });

  const [loading, setLoading] = useState(true);

  // -----------------------------
  // LOAD EXISTING JOB DETAILS
  // -----------------------------
  useEffect(() => {
    API.get(`/job/jobs/${id}/`)
      .then((res) => {
        setForm(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load job");
        navigate("/jobs");
      });
  }, [id, navigate]);

  // -----------------------------
  // HANDLE INPUT CHANGE
  // -----------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // -----------------------------
  // HANDLE FORM SUBMIT
  // -----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    API.put(`/job/update-job/${id}/`, form)
      .then(() => {
        alert("Job updated successfully!");
        navigate("/jobs-list");
      })
      .catch(() => alert("Update failed"));
  };

  if (loading) return <p className="loading">Loading job...</p>;

  return (
    <div className="editjob-container">
      <h2>Edit Job</h2>

      <form className="editjob-form" onSubmit={handleSubmit}>
        <label>Job Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Company</label>
        <input
          type="text"
          name="company"
          value={form.company}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          required
        ></textarea>

        <label>Salary</label>
        <input
          type="text"
          name="salary"
          value={form.salary}
          onChange={handleChange}
        />

        <label>Location</label>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-update">Update Job</button>
      </form>
    </div>
  );
}

export default EditJob;
