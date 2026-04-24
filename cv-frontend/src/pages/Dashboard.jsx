import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [student, setStudent] = useState(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 🔹 Fetch logged-in student profile
        const studentRes = await API.get("/internsdetails/me/");
        setStudent(studentRes.data);

        // 🔹 Fetch jobs matching course
        const jobsRes = await API.get(
          `/jobs/?course=${studentRes.data.course}`
        );
        setJobs(jobsRes.data);
      } catch (error) {
        console.error("Error loading dashboard:", error);
      }
    };

    fetchData();
  }, []);

  if (!student) return <h3>Loading...</h3>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Welcome, {student.name}</h2>

      {/* 🔹 PROFILE CARD */}
      <div style={cardStyle}>
        <h3>My Profile</h3>
        <p><b>Email:</b> {student.email}</p>
        <p><b>Phone:</b> {student.phone}</p>
        <p><b>Course:</b> {student.course}</p>
      </div>

      {/* 🔹 JOB SECTION */}
      <div style={cardStyle}>
        <h3>Recommended Jobs</h3>

        {jobs.length === 0 ? (
          <p>No jobs available for your course</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} style={jobStyle}>
              <h4>{job.title}</h4>
              <p>{job.company}</p>
              <button onClick={() => applyJob(job.id)}>
                Apply
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

const jobStyle = {
  borderBottom: "1px solid #ddd",
  paddingBottom: "10px",
  marginBottom: "10px",
};

async function applyJob(jobId) {
  try {
    await API.post(`/jobs/${jobId}/apply/`);
    alert("Applied successfully");
  } catch (error) {
    alert("Already applied or unauthorized");
  }
}

export default Dashboard;