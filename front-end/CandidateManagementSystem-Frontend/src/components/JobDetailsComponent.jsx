import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJob, getApplicants, applyToJob } from "../services/JobService";

const JobDetailsComponent = () => {
  const { id } = useParams(); // jobId from route
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [message, setMessage] = useState("");         // <- Add message state
  const [candidateId, setCandidateId] = useState("");

  useEffect(() => {
    if (!id) return;
    // Fetch job details
    getJob(id)
      .then((response) => setJob(response.data))
      .catch((error) => {
        console.error("Failed to load job:", error);
        setMessage("Failed to load job details.");
      });

    // Fetch applicants
    fetchApplicants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function fetchApplicants() {
    if (!id) return;
    getApplicants(id)
      .then((response) => setApplicants(response.data))
      .catch((error) => {
        console.error("Failed to load applicants:", error);
        setApplicants([]);
      });
  }

  function handleApply() {
    // validation: candidateId must be present and a positive integer
    if (!candidateId || String(candidateId).trim() === "") {
      setMessage("Please enter your Candidate ID before applying.");
      return;
    }
    const cid = Number(candidateId);
    if (Number.isNaN(cid) || cid <= 0) {
      setMessage("Candidate ID must be a positive number.");
      return;
    }

    // send apply request
    applyToJob(id, { candidateId: cid })
      .then(() => {
        setMessage("Application submitted successfully ✅");
        setCandidateId(""); // clear input
        fetchApplicants(); // refresh list
      })
      .catch((error) => {
        console.error("Apply failed:", error);
        // friendly message: try to read server message if present
        const serverMsg =
          error?.response?.data?.message ||
          error?.response?.data ||
          error?.message;
        setMessage(
          `Failed to apply ❌${serverMsg ? " — " + serverMsg : ""}`
        );
      });
  }

  if (!job) return <p>Loading job details...</p>;

  // Support both camelCase and snake_case responses
  const title = job.title || job.job_title || "";
  const description = job.description || job.job_description || "";
  const skills = job.requiredSkills || job.required_skills || "";
  const recruiter = job.recruiterId || job.recruiter_id || "";

  return (
    <div className="container">
      <h2 className="text-center">Job Details</h2>

      <div className="card mb-3">
        <div className="card-body">
          <h4>{title}</h4>
          <p><strong>Description:</strong> {description}</p>
          <p><strong>Required Skills:</strong> {skills}</p>
          <p><strong>Recruiter Id:</strong> {recruiter}</p>
        </div>
      </div>

      <div className="mb-3">
        <h5>Apply for this job</h5>
        <div className="input-group" style={{ maxWidth: 420 }}>
          <input
            type="number"
            min="1"
            className="form-control"
            placeholder="Enter your candidate id (e.g. 1)"
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
          />
          <button className="btn btn-success" onClick={handleApply}>
            Apply
          </button>
        </div>
        <small className="text-muted d-block mt-1">
          (In this demo, there is no auth — enter the Candidate ID to apply)
        </small>

        {message && <div className="alert alert-info mt-2">{message}</div>}
      </div>

      <h3 className="mt-4">Applicants</h3>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Candidate Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Status</th>
            <th>Resume Link</th>
          </tr>
        </thead>
        <tbody>
          {applicants.length === 0 ? (
            <tr>
              <td colSpan="6">No applicants yet</td>
            </tr>
          ) : (
            applicants.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone_number || c.phoneNumber}</td>
                <td>{c.current_status || c.currentStatus}</td>
                <td>
                  {c.resume_link ? (
                    <a href={c.resume_link} target="_blank" rel="noreferrer">
                      View Resume
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default JobDetailsComponent;
