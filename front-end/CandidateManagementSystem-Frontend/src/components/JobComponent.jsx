// // components/JobComponent.jsx
// import React, { useState, useEffect } from "react";
// import { createJob, getJob, updateJob } from "../services/JobService";
// import { useNavigate, useParams } from "react-router-dom";
// import authService from "../services/authService";

// const JobComponent = () => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [requiredSkills, setRequiredSkills] = useState("");
//   const [recruiterId, setRecruiterId] = useState("");
//   const { id } = useParams();
//   const navigator = useNavigate();
//   const user = authService.getCurrentUser();

//   useEffect(() => {
//     if (id) {
//       getJob(id)
//         .then((response) => {
//           const job = response.data;
//           setTitle(job.title);
//           setDescription(job.description);
//           setRequiredSkills(job.requiredSkills);
//           setRecruiterId(job.recruiterId);
//         })
//         .catch((error) => console.error(error));
//     }
//   }, [id]);

//   const isAdmin = user?.role === 'ADMIN';
//   const isRecruiter = user?.role === 'RECRUITER';

//   function saveOrUpdateJob(e) {
//     e.preventDefault();
//     // front-end guard
//     if (!(isAdmin || isRecruiter)) {
//       alert("You are not authorized to create or edit jobs.");
//       return;
//     }

//     const job = { title, description, requiredSkills, recruiterId };

//     if (id) {
//       updateJob(id, job)
//         .then(() => navigator("/jobs"))
//         .catch((error) => {
//           if (error.response?.status === 403) alert("Not authorized");
//           else console.error(error);
//         });
//     } else {
//       createJob(job)
//         .then(() => navigator("/jobs"))
//         .catch((error) => {
//           if (error.response?.status === 403) alert("Not authorized");
//           else console.error(error);
//         });
//     }
//   }

//   return (
//     <div className="container">
//       <h2 className="text-center">{id ? "Update Job" : "Add Job"}</h2>
//       <div className="card col-md-6 offset-md-3">
//         <div className="card-body">
//           <form>
//             <div className="form-group mb-2">
//               <label>Title</label>
//               <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
//             </div>
//             <div className="form-group mb-2">
//               <label>Description</label>
//               <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
//             </div>
//             <div className="form-group mb-2">
//               <label>Required Skills</label>
//               <input type="text" className="form-control" value={requiredSkills} onChange={(e) => setRequiredSkills(e.target.value)} />
//             </div>
//             <div className="form-group mb-2">
//               <label>Recruiter Id</label>
//               <input type="number" className="form-control" value={recruiterId} onChange={(e) => setRecruiterId(e.target.value)} />
//             </div>

//             {/* Show submit only to admin/recruiter */}
//             {(isAdmin || isRecruiter) ? (
//               <button className="btn btn-success" onClick={saveOrUpdateJob}>
//                 Submit
//               </button>
//             ) : (
//               <div className="alert alert-warning">You are not authorized to add or update jobs.</div>
//             )}
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobComponent;


// src/components/JobComponent.jsx
import React, { useState, useEffect } from "react";
import { createJob, getJob, updateJob } from "../services/JobService";
import { useNavigate, useParams } from "react-router-dom";
import authService from "../services/authService";

const JobComponent = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [recruiterId, setRecruiterId] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const role = user?.role || "";
  const isAdmin = role.includes("ADMIN");
  const isRecruiter = role.includes("RECRUITER");

  useEffect(() => {
    if (id) {
      getJob(id).then(res => {
        const job = res.data;
        setTitle(job.title);
        setDescription(job.description);
        setRequiredSkills(job.requiredSkills);
        setRecruiterId(job.recruiterId);
      }).catch(err => console.error(err));
    }
  }, [id]);

  function saveOrUpdateJob(e) {
    e.preventDefault();
    if (!(isAdmin || isRecruiter)) {
      alert("You are not authorized to create or edit jobs.");
      return;
    }
    const job = { title, description, requiredSkills, recruiterId };
    const op = id ? updateJob(id, job) : createJob(job);
    op.then(() => navigate("/jobs")).catch(err => {
      console.error(err);
      if (err.response?.status === 403) alert('Not authorized');
      else alert('Save failed');
    });
  }

  return (
    <div className="container">
      <h2 className="text-center">{id ? "Update Job" : "Add Job"}</h2>
      <div className="card col-md-6 offset-md-3">
        <div className="card-body">
          <form>
            <div className="form-group mb-2">
              <label>Title</label>
              <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="form-group mb-2">
              <label>Description</label>
              <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="form-group mb-2">
              <label>Required Skills</label>
              <input type="text" className="form-control" value={requiredSkills} onChange={(e) => setRequiredSkills(e.target.value)} />
            </div>
            <div className="form-group mb-2">
              <label>Recruiter Id</label>
              <input type="number" className="form-control" value={recruiterId} onChange={(e) => setRecruiterId(e.target.value)} />
            </div>

            {(isAdmin || isRecruiter) ? (
              <button className="btn btn-success" onClick={saveOrUpdateJob}>Submit</button>
            ) : (
              <div className="alert alert-warning">You are not authorized to add or update jobs.</div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default JobComponent;
