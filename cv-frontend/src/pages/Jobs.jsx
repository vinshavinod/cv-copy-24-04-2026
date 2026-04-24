import React, { useState } from "react";
import API from "../api";
import "./Jobs.css";  // 🔥 Import CSS file

function Jobs() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    description: "",
    salary: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    API.post("/job/add-job/", form)
      .then(() => alert("Job Added Successfully"))
      .catch(() => alert("Error adding job"));
  };

  return (
    <div className="job-container">
      <div className="job-card">
        <h2 className="job-heading">Add Job</h2>

        <form onSubmit={handleSubmit} className="job-form">
          <input name="title" placeholder="Job Title" onChange={handleChange} required />
          <input name="company" placeholder="Company" onChange={handleChange} required />
          <input name="location" placeholder="Location" onChange={handleChange} required />
          <input name="salary" placeholder="Salary" onChange={handleChange} />
          <textarea name="description" placeholder="Job Description" onChange={handleChange} required />
          <button>Add Job</button>
        </form>
      </div>
    </div>
  );
}

export default Jobs;
