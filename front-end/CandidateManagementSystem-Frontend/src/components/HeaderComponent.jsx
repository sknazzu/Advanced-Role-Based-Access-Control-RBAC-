// // // components/HeaderComponent.jsx
// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import authService from '../services/authService';

// // const HeaderComponent = () => {
// //   const user = authService.getCurrentUser();

// //   return (
// //     <header className="p-2 border-bottom">
// //       <nav className="d-flex align-items-center gap-3">
// //         <Link to="/">Jobs</Link>
// //         {user && <Link to="/candidates">Candidates</Link>}
// //         {!user ? (
// //           <Link to="/login">Login</Link>
// //         ) : (
// //           <>
// //             <span>Signed in as <b>{user.email}</b> (<i>{user.role}</i>)</span>
// //             <button className="btn btn-sm btn-outline-secondary" onClick={() => authService.logout()}>Logout</button>
// //           </>
// //         )}
// //       </nav>
// //     </header>
// //   );
// // };

// // export default HeaderComponent;
// // components/HeaderComponent.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';
// import authService from '../services/authService';

// const HeaderComponent = () => {
//   const user = authService.getCurrentUser();

//   return (
//     <header className="p-2 border-bottom">
//       <nav className="d-flex align-items-center gap-3">
//         <Link to="/jobs">Jobs</Link>
//         <Link to="/candidates">Candidates</Link>
//         {!user ? (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         ) : (
//           <>
//             <span>Signed in as: <b>{user.email}</b> (<i>{user.role}</i>)</span>
//             <button className="btn btn-sm btn-outline-secondary" onClick={() => authService.logout()}>Logout</button>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// };

// export default HeaderComponent;
// src/components/HeaderComponent.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import authService from '../services/authService';

const HeaderComponent = () => {
  const user = authService.getCurrentUser();

  return (
    <header className="p-2 border-bottom">
      <nav className="d-flex align-items-center gap-3">
        <Link to="/jobs">Jobs</Link>
        <Link to="/candidates">Candidates</Link>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <span>Signed in as: <b>{user.email}</b> (<i>{user.role}</i>)</span>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => authService.logout()}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
};

export default HeaderComponent;
