// import './App.css'
// import CandidateComponent from './components/CandidateComponent'
// import FooterComponent from './components/FooterComponent'
// import HeaderComponent from './components/HeaderComponent'
// import ListCandidateComponent from './components/ListCandidateComponent'
// import JobListComponent from './components/JobListComponent';
// import JobDetailsComponent from './components/JobDetailsComponent';

// import LoginComponent from './components/LoginComponent';
// import RequireAuth from './components/RequireAuth';
// import RegisterComponent from "./components/RegisterComponent";




// import { BrowserRouter ,Routes,Route} from 'react-router-dom'
// import JobComponent from './components/JobComponent'
// function App() {

//   return (
//     <>
//     <BrowserRouter>
//     <HeaderComponent></HeaderComponent>
//     <Routes>

//       {/* // http://localhost:3000  */}
//     {/* <Route path='/' element={ <ListCandidateComponent />}></Route> */}
    
//        {/* // http://localhost:3000/candidates  */}
//     {/* <Route path='/candidates' element={ <ListCandidateComponent />} ></Route> */}

//           {/* // http://localhost:3000/add-candidate */}
//     {/* <Route path='/add-candidate' element={ <CandidateComponent />} ></Route> */}
    
//       {/* // http://localhost:3000/add-candidate/1 */}
//     {/* <Route path='/edit-candidate/:id' element={<CandidateComponent />}> </Route> */}
    
//     //jobs 
//     {/* <Route path="/jobs" element={<JobListComponent />} />
// <Route path="/add-job" element={<JobComponent />} />
// <Route path="/edit-job/:id" element={<JobComponent />} />
// <Route path="/jobs/:id" element={<JobDetailsComponent />} />

//     //login

//     <Route path="/login" element={<LoginComponent />} />
    
//     //RequireAuth
//     <Route
//             path="/"
//             element={
//               <RequireAuth>
//                 <JobListComponent />
//               </RequireAuth>
//             }
//           />

//             //register
//             <Route path="/register" element={<RegisterComponent />} /> */}
//   <Route path="/" element={<JobListComponent />} /> 
//   <Route path="/candidates" element={<RequireAuth><ListCandidateComponent /></RequireAuth>} />
//   <Route path="/add-candidate" element={<RequireAuth><CandidateComponent /></RequireAuth>} />
//   <Route path="/edit-candidate/:id" element={<RequireAuth><CandidateComponent /></RequireAuth>} />

//   <Route path="/jobs" element={<RequireAuth><JobListComponent /></RequireAuth>} />
//   <Route path="/add-job" element={<RequireAuth><JobComponent /></RequireAuth>} />
//   <Route path="/edit-job/:id" element={<RequireAuth><JobComponent /></RequireAuth>} />
//   <Route path="/jobs/:id" element={<RequireAuth><JobDetailsComponent /></RequireAuth>} />

//   <Route path="/login" element={<LoginComponent />} />
//   <Route path="/register" element={<RegisterComponent />} />
//     </Routes>
//     <FooterComponent/>

   
//     </BrowserRouter>
//     </>   
//   )
// }

// export default App
// App.jsx
import './App.css';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import LoginComponent from './components/LoginComponent';
import RegisterComponent from './components/RegisterComponent';
import JobListComponent from './components/JobListComponent';
import JobComponent from './components/JobComponent';
import JobDetailsComponent from './components/JobDetailsComponent';
import ListCandidateComponent from './components/ListCandidateComponent';
import CandidateComponent from './components/CandidateComponent';
import RequireAuth from './components/RequireAuth';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <HeaderComponent />
      <div className="container mt-3">
        <Routes>
          <Route path="/login" element={<LoginComponent />} />
          <Route path="/register" element={<RegisterComponent />} />

          <Route path="/" element={<RequireAuth><JobListComponent /></RequireAuth>} />
          <Route path="/jobs" element={<RequireAuth><JobListComponent /></RequireAuth>} />
          <Route path="/add-job" element={<RequireAuth allowedRoles={['ADMIN','RECRUITER']}><JobComponent /></RequireAuth>} />
          <Route path="/edit-job/:id" element={<RequireAuth allowedRoles={['ADMIN','RECRUITER']}><JobComponent /></RequireAuth>} />
          <Route path="/jobs/:id" element={<RequireAuth><JobDetailsComponent /></RequireAuth>} />

          <Route path="/candidates" element={<RequireAuth allowedRoles={['ADMIN','RECRUITER','HIRING_MANAGER']}><ListCandidateComponent /></RequireAuth>} />
          <Route path="/add-candidate" element={<RequireAuth><CandidateComponent /></RequireAuth>} />
          <Route path="/edit-candidate/:id" element={<RequireAuth><CandidateComponent /></RequireAuth>} />
        </Routes>
      </div>
      <FooterComponent />
    </BrowserRouter>
  );
}

export default App;
