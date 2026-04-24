import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";   // ✅ REQUIRED
import "./JobList.css";

function JobList() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = () => {
    API.get("/job/jobs/")   // ✔️ verify this URL
      .then((res) => setJobs(res.data))
      .catch((err) => console.error("GET Error:", err));
  };

  const handleDelete = () => {
    console.log("Deleting ID:", deleteId);

    API.delete(`/job/delete-job/${deleteId}/`)   // ✔️ verify URL
      .then(() => {
        alert("Deleted successfully");
        setDeleteId(null);
        loadJobs();
      })
      .catch((err) => {
        console.error("DELETE ERROR:", err);
        alert("Delete failed — check backend URL or method");
      });
  };

  return (
    <div className="joblist-wrapper">
      <h2 className="title">Available Job Opportunities</h2>

      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        <div className="job-grid">
          {jobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>

              <div className="info-row">
                <span>📍 {job.location}</span>
                <span>💼 {job.salary}</span>
              </div>

              <p className="description">{job.description}</p>

              <div className="action-row">
                <button className="edit-btn" onClick={() => navigate(`/edit-job/${job.id}`)}>
                  Edit
                </button>

                <button className="delete-btn" onClick={() => setDeleteId(job.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Delete</h3>
            <p>Are you sure?</p>

            <div className="modal-buttons">
              <button className="cancel" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="confirm" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobList;
