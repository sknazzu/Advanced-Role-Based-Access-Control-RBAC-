// // import React ,{useEffect, useState} from 'react'
// // import { deleteCandidate, listCandidates } from '../services/CandidateService'
// // import { useNavigate } from 'react-router-dom'

// // const ListCandidateComponent = () => {

// //     const [candidates, setCandidates] = useState([])
// //       const user = authService.getCurrentUser(); // { email, role }

// //     const navigator=useNavigate();
    
    
// //     useEffect(()=>{
// //         getAllCandidates();
// //     },[])

// //         function getAllCandidates(){
// //             listCandidates().then((response) =>{
// //             setCandidates(response.data);
// //         }).catch(error => {
// //             console.error(error);
// //         })

// //         }
// //     //    const CandidateData=[
// // // {
// // //     "id" : 1,
// // //     "name":"nazma",
// // //     "email":"nazma11@gmail.com",
// // //     "phone_number":"8125774275",
// // //     "current_status":"intervewing",
// // //     "resume_link":"http:/resume/nazma.pdf"
// // //    },
// // //    {
// // //     "id" : 2,
// // //     "name":"reshma",
// // //     "email":"reshma11@gmail.com",
// // //     "phone_number":"9949884752",
// // //     "current_status":"intervewing",
// // //     "resume_link":"http:/resume/reshma.pdf"
// // //    }
// // //    ,
// // //    {
// // //     "id" : 3,
// // //     "name":"zubeda",
// // //     "email":"zubeda21@gmail.com",
// // //     "phone_number":"8649884752",
// // //     "current_status":"intervewing",
// // //     "resume_link":"http:/resume/zubeda.pdf"
// // //    }
// // //    ]

// // function addNewCandidate(){
// //     navigator('/add-candidate')
// // }

// // function updateCandidate(id){
// //     navigator(`/edit-candidate/${id}`)
// // }

// // function removeCandidate(id){
// //     console.log(id);

// //     deleteCandidate(id).then((response)=>{
// //         getAllCandidates();
// //     }).catch(error => {
// //         console.error(error);
// //     })
// // }
// //     return (
// //     <div className='container'>

// //         <h2 className='text-center'>Candidates Details</h2>
// //             <button className='btn btn-primary' onClick={addNewCandidate}>Add Candidate</button>
// //         <table className='table table-striped table-bordered'>
// //             <thead>
// //                 <tr>
// //                     <th>Id</th>
// //                     <th>Name</th>
// //                     <th>Email</th>
// //                     <th>Phone_number</th>
// //                     <th>Current_Status</th>
// //                     <th>resume_link</th>
// //                     <th>Actions</th>
// //                 </tr>
// //             </thead>

// //             <tbody>
// //                 {
// //                     candidates.map(candidate =>
// //                         <tr key={candidate.id}>
// //                             <td>{candidate.id}</td>
// //                             <td>{candidate.name}</td>
// //                             <td>{candidate.email}</td>
// //                             <td>{candidate.phone_number}</td>
// //                             <td>{candidate.current_status}</td>
// //                             <td>{candidate.resume_link}</td>
// //                             <td>
// //                                 <button className='btn btn-info' onClick={()=> updateCandidate(candidate.id)}>Update</button>
                                
// //                                 <button className='btn btn-danger' onClick={()=> removeCandidate(candidate.id)}
// //                                     style={{marginLeft: '10px'}}
// //                                     >Delete</button>
// //                             </td>
// //                         </tr>
// //                     )
// //                 }
// //                 <tr>

// //                 </tr>
// //             </tbody>
// //         </table>
// //     </div>
// //   )
// // }

// // export default ListCandidateComponent

// // components/ListCandidateComponent.jsx
// // src/components/ListCandidateComponent.jsx
// import React, { useEffect, useState } from 'react';
// import { listCandidates } from '../services/CandidateService';
// import authService from '../services/authService';

// const ListCandidateComponent = () => {
//   const [candidates, setCandidates] = useState([]);
//   const user = authService.getCurrentUser();

//   useEffect(() => {
//     fetchCandidates();
//   }, []);

//   const fetchCandidates = async () => {
//     try {
//       // Option 1: backend filters automatically by token
//       // Option 2: backend expects managerEmail query param
//       if (user?.role === 'HIRING_MANAGER') {
//         // try sending managerEmail (adjust key if backend expects managerId)
//         const res = await listCandidates(user.email);
//         console.log('listCandidates response (manager):', res);
//         if (Array.isArray(res.data)) setCandidates(res.data);
//         else if (Array.isArray(res.data.content)) setCandidates(res.data.content);
//         else {
//           const arrValue = Object.values(res.data).find(v => Array.isArray(v));
//           if (arrValue) setCandidates(arrValue);
//           else setCandidates([]);
//         }
//       } else {
//         const res = await listCandidates();
//         console.log('listCandidates response:', res);
//         if (Array.isArray(res.data)) setCandidates(res.data);
//         else if (Array.isArray(res.data.content)) setCandidates(res.data.content);
//         else {
//           const arrValue = Object.values(res.data).find(v => Array.isArray(v));
//           if (arrValue) setCandidates(arrValue);
//           else setCandidates([]);
//         }
//       }
//     } catch (err) {
//       console.error('fetchCandidates error:', err);
//       alert('Failed to fetch candidates. Check console.');
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Candidates</h2>
//       <table className="table table-striped table-bordered">
//         <thead>
//           <tr>
//             <th>Candidate Id</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Applied Job Id</th>
//           </tr>
//         </thead>
//         <tbody>
//           {candidates.map(c => (
//             <tr key={c.id}>
//               <td>{c.id}</td>
//               <td>{c.name}</td>
//               <td>{c.email}</td>
//               <td>{c.phone}</td>
//               <td>{c.jobId}</td>
//             </tr>
//           ))}
//           {candidates.length === 0 && <tr><td colSpan="5" className="text-center">No candidates</td></tr>}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ListCandidateComponent;

// src/components/ListCandidateComponent.jsx
import React, { useEffect, useState } from 'react';
import { listCandidates } from '../services/CandidateService';
import authService from '../services/authService';

const ListCandidateComponent = () => {
  const [candidates, setCandidates] = useState([]);
  const user = authService.getCurrentUser();
//   const role = user?.role || "";
    const role = localStorage.getItem("role");


  const isHiringManager = role.includes("HIRING") || role.includes("MANAGER");

  useEffect(() => {
    fetchCandidates();
    // eslint-disable-next-line
  }, []);

  const fetchCandidates = async () => {
    try {
      let res;
      if (isHiringManager) {
        // call backend with managerEmail (if backend supports it)
        res = await listCandidates(user.email);
      } else {
        // admin and recruiter get all candidates
        res = await listCandidates();
      }
      const data = res.data;
      if (Array.isArray(data)) setCandidates(data);
      else if (Array.isArray(data.content)) setCandidates(data.content);
      else {
        const arr = Object.values(data || {}).find(v => Array.isArray(v));
        setCandidates(arr || []);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to fetch candidates, check console');
    }
  };

  return (
    <div className="container">
      <h2>Candidates</h2>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Candidate Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Applied Job Id</th>
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {candidates.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.appliedJobId}</td>
              {role === "admin" && (
              <td>
                <button onClick={() => deleteCandidate(c.id)}>Delete</button>
              </td>
            )}
            </tr>
          ))}
          {candidates.length === 0 && <tr><td colSpan="5" className="text-center">No candidates</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default ListCandidateComponent;
