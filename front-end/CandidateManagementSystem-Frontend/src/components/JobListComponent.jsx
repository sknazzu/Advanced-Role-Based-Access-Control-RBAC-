// // components/JobListComponent.jsx
// import React, { useEffect, useState } from "react";
// import { listJobs, deleteJob } from "../services/JobService";
// import { useNavigate } from "react-router-dom";
// import authService from "../services/authService";

// const JobListComponent = () => {
//   const [jobs, setJobs] = useState([]);
//   const navigator = useNavigate();
//   const user = authService.getCurrentUser(); // { email, role }

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   function fetchJobs() {
//     listJobs()
//       .then((response) => setJobs(response.data))
//       .catch((error) => console.error(error));
//   }

//   function addJob() {
//     navigator("/add-job");
//   }

//   function editJob(id) {
//     navigator(`/edit-job/${id}`);
//   }

//   async function removeJob(id) {
//     if (!window.confirm("Are you sure you want to delete this job?")) return;
//     try {
//       await deleteJob(id);
//       fetchJobs();
//     } catch (error) {
//       // show message if 403
//       if (error.response && error.response.status === 403) {
//         alert("You are not authorized to delete this job.");
//       } else {
//         console.error(error);
//       }
//     }
//   }

//   function viewJob(id) {
//     navigator(`/jobs/${id}`);
//   }

//   // helper: role check (normalize)
//   const isAdmin = user?.role === 'ADMIN';
//   const isRecruiter = user?.role === 'RECRUITER';

//   return (
//     <div className="container">
//       <h2 className="text-center">Jobs List</h2>

//       {/* Add job button only for ADMIN or RECRUITER */}
//       {(isAdmin || isRecruiter) && (
//         <button className="btn btn-primary mb-2" onClick={addJob}>
//           Add Job
//         </button>
//       )}

//       <table className="table table-striped table-bordered">
//         <thead>
//           <tr>
//             <th>Job Id</th>
//             <th>Title</th>
//             <th>Description</th>
//             <th>Required Skills</th>
//             <th>Recruiter Id</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {jobs.map((job) => (
//             <tr key={job.id}>
//               <td>{job.id}</td>
//               <td>{job.title}</td>
//               <td>{job.description}</td>
//               <td>{job.requiredSkills}</td>
//               <td>{job.recruiterId}</td>
//               <td>
//                 {/* Edit allowed for admin + recruiter */}
//                 {(isAdmin || isRecruiter) && (
//                   <button className="btn btn-info" onClick={() => editJob(job.id)}>
//                     Update
//                   </button>
//                 )}

//                 {/* Delete allowed only for admin */}
//                 {isAdmin && (
//                   <button className="btn btn-danger ms-2" onClick={() => removeJob(job.id)}>
//                     Delete
//                   </button>
//                 )}

//                 <button
//                   className="btn btn-secondary ms-2"
//                   onClick={() => viewJob(job.id)}
//                 >
//                   View
//                 </button>
//               </td>
//             </tr>
//           ))}
//           {jobs.length === 0 && (
//             <tr><td colSpan="6" className="text-center">No jobs found</td></tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default JobListComponent;
// src/components/JobListComponent.jsx
// import React, { useEffect, useState } from "react";
// import { listJobs, deleteJob } from "../services/JobService";
// import { useNavigate } from "react-router-dom";
// import authService from "../services/authService";

// const role = localStorage.getItem("role");

// const JobListComponent = () => {
//   const [jobs, setJobs] = useState([]);
//   const navigator = useNavigate();
//   const user = authService.getCurrentUser(); // { email, role }

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   async function fetchJobs() {
//     try {
//       const response = await listJobs(); // response from api instance
//       console.log('listJobs response:', response);

//       // handle common server shapes:
//       // 1) response.data is an array -> use it
//       if (Array.isArray(response.data)) {
//         setJobs(response.data);
//         return;
//       }

//       // 2) response.data.content (Spring Pageable)
//       if (response.data && Array.isArray(response.data.content)) {
//         setJobs(response.data.content);
//         return;
//       }

//       // 3) response.data.jobs or response.data.data
//       if (response.data && Array.isArray(response.data.jobs)) {
//         setJobs(response.data.jobs);
//         return;
//       }
//       if (response.data && Array.isArray(response.data.data)) {
//         setJobs(response.data.data);
//         return;
//       }

//       // fallback: if server returned object with single key whose value is an array
//       if (response.data && typeof response.data === 'object') {
//         const arrValue = Object.values(response.data).find(v => Array.isArray(v));
//         if (arrValue) {
//           setJobs(arrValue);
//           return;
//         }
//       }

//       // nothing matched -> set empty and log
//       console.warn('Unhandled jobs response shape, response.data:', response.data);
//       setJobs([]);
//     } catch (error) {
//       console.error('fetchJobs error:', error);
//       // show user-friendly message if 401/403
//       if (error.response && (error.response.status === 401 || error.response.status === 403)) {
//         alert('You are not authorized or your session expired. Please login again.');
//         // optional: redirect to login
//         window.location.href = '/login';
//       } else {
//         alert('Failed to fetch jobs. See console for details.');
//       }
//     }
//   }

//   function addJob() {
//     navigator("/add-job");
//   }

//   function editJob(id) {
//     navigator(`/edit-job/${id}`);
//   }

//   async function removeJob(id) {
//     if (!window.confirm("Are you sure you want to delete this job?")) return;
//     try {
//       await deleteJob(id);
//       fetchJobs();
//     } catch (error) {
//       if (error.response && error.response.status === 403) {
//         alert("You are not authorized to delete this job.");
//       } else {
//         console.error(error);
//       }
//     }
//   }

//   function viewJob(id) {
//     navigator(`/jobs/${id}`);
//   }

//   const isAdmin = user?.role === 'ADMIN';
//   const isRecruiter = user?.role === 'RECRUITER';

//   return (
//     <div className="container">
//       <h2 className="text-center">Jobs List</h2>

//       {(isAdmin || isRecruiter) && (
//         <button className="btn btn-primary mb-2" onClick={addJob}>Add Job</button>
//       )}

//       <table className="table table-striped table-bordered">
//         <thead>
//           <tr>
//             <th>Job Id</th>
//             <th>Title</th>
//             <th>Description</th>
//             <th>Required Skills</th>
//             <th>Recruiter Id</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {jobs.map((job) => (
//             <tr key={job.id}>
//               <td>{job.id}</td>
//               <td>{job.title}</td>
//               <td>{job.description}</td>
//               <td>{job.requiredSkills}</td>
//               <td>{job.recruiterId}</td>
//               <td>
//                 {(isAdmin || isRecruiter) && (
//                   <button className="btn btn-info" onClick={() => editJob(job.id)}>Update</button>
//                 )}
//                 {isAdmin && (
//                   <button className="btn btn-danger ms-2" onClick={() => removeJob(job.id)}>Delete</button>
//                 )}
//                 <button className="btn btn-secondary ms-2" onClick={() => viewJob(job.id)}>View</button>
//               </td>
//             </tr>
//           ))}
//           {jobs.length === 0 && (
//             <tr><td colSpan="6" className="text-center">No jobs found</td></tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default JobListComponent;

// src/components/JobListComponent.jsx
import React, { useEffect, useState } from "react";
import { listJobs, deleteJob } from "../services/JobService";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

const JobListComponent = () => {
  const [jobs, setJobs] = useState([]);
  const navigator = useNavigate();
  const user = authService.getCurrentUser(); // { email, role, userId }
  const role = user?.role || "";

  // tolerant role checks (works even if backend stored "admin" or "Admin")
  const isAdmin = role.includes("ADMIN");
  const isRecruiter = role.includes("RECRUITER");
  const isHiringManager = role.includes("HIRING") || role.includes("HIRING_MANAGER") || role.includes("MANAGER");

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      const response = await listJobs();
      // handle array or content[]
      const data = response.data;
      if (Array.isArray(data)) setJobs(data);
      else if (Array.isArray(data.content)) setJobs(data.content);
      else {
        // fallback: find first array value
        const arr = Object.values(data || {}).find(v => Array.isArray(v));
        setJobs(arr || []);
      }
    } catch (error) {
      console.error('fetchJobs error:', error);
      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        alert('Session expired or unauthorized. Please login again.');
        window.location.href = '/login';
      } else {
        alert('Failed to fetch jobs. See console for details.');
      }
    }
  }

  function addJob() {
    navigator("/add-job");
  }

  function editJob(id) {
    navigator(`/edit-job/${id}`);
  }

  async function removeJob(id) {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteJob(id);
      fetchJobs();
    } catch (error) {
      if (error.response && error.response.status === 403) {
        alert("You are not authorized to delete this job.");
      } else {
        console.error(error);
        alert('Failed to delete job');
      }
    }
  }

  function viewJob(id) {
    navigator(`/jobs/${id}`);
  }

  return (
    <div className="container">
      <h2 className="text-center">Jobs List</h2>

      {/* Add job only for Admin or Recruiter */}
      {(isAdmin || isRecruiter) && (
        <button className="btn btn-primary mb-2" onClick={addJob}>Add Job</button>
      )}

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Job Id</th>
            <th>Title</th>
            <th>Description</th>
            <th>Required Skills</th>
            <th>Recruiter Id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.id}</td>
              <td>{job.title}</td>
              <td>{job.description}</td>
              <td>{job.requiredSkills}</td>
              <td>{job.recruiterId}</td>
              <td>
                {/* Update allowed for Admin or Recruiter */}
                {(isAdmin || isRecruiter) && (
                  <button className="btn btn-info" onClick={() => editJob(job.id)}>Update</button>
                )}

                {/* Delete allowed only for Admin */}
                {isAdmin && (
                  <button className="btn btn-danger ms-2" onClick={() => removeJob(job.id)}>Delete</button>
                )}

                <button className="btn btn-secondary ms-2" onClick={() => viewJob(job.id)}>View</button>
              </td>
            </tr>
          ))}
          {jobs.length === 0 && (
            <tr><td colSpan="6" className="text-center">No jobs found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default JobListComponent;
