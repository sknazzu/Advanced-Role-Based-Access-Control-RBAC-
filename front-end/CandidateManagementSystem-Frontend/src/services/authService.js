// // services/authService.js
// import api from './api';
// import { jwtDecode } from 'jwt-decode';

// // normalize role and extract email (subject)
// const parsePayload = (token) => {
//   try {
//     const payload = jwtDecode(token);
//     const rawRole = (payload.role || payload?.ROLE || payload?.roles || '').toString();
//     const role = rawRole ? rawRole.replace(/\s+/g, '_').toUpperCase() : null;
//     const email = payload.sub || payload.email || null;
//     const userId = payload.userId || payload.id || payload?.user_id || null; // maybe present
//     return { role, email, userId };
//   } catch (e) {
//     return { role: null, email: null, userId: null };
//   }
// };

// const login = async (email, password) => {
//   // backend: POST /login returns { token: "..." } (JwtResponse)
//   const res = await api.post('/login', { email, password });
//   const token = res.data?.token || res.data;
//   if (!token) throw new Error('No token returned by server');

//   localStorage.setItem('token', token);
//   const payload = jwtDecode(token);
//   const roleRaw = payload.role || payload?.ROLE || payload?.roles;
//   const role = roleRaw ? roleRaw.toString().toUpperCase() : null;
//   const emailSub = payload.sub || payload.email || null;
//   if (role) localStorage.setItem('role', role);
//   if (emailSub) localStorage.setItem('email', emailSub);
//   return { token, role, email: emailSub };
// };

// const logout = () => {
//   localStorage.removeItem('token');
//   localStorage.removeItem('role');
//   localStorage.removeItem('email');
//   window.location.href = '/login';
// };

// const getCurrentUser = () => {
//   const token = localStorage.getItem('token');
//   if (!token) return null;
//   try {
//     const payload = jwtDecode(token);
//     const roleRaw = payload.role || payload?.ROLE || payload?.roles;
//     const role = roleRaw ? roleRaw.replace(/\s+/g,'_').toUpperCase() : null;
//     const email = payload.sub || payload.email || null;
//     return { email, role };
//   } catch (e) {
//     return null;
//   }
// };

// export default { login, logout, getCurrentUser };
// src/services/authService.js
import api from './api';
import { jwtDecode } from 'jwt-decode';

// normalize role and extract email (subject)
const parsePayload = (token) => {
  try {
    const payload = jwtDecode(token);
    const rawRole = (payload.role || payload?.ROLE || payload?.roles || '').toString();
    const role = rawRole ? rawRole.replace(/\s+/g, '_').toUpperCase() : null;
    const email = payload.sub || payload.email || null;
    const userId = payload.userId || payload.id || payload?.user_id || null; // maybe present
    return { role, email, userId };
  } catch (e) {
    return { role: null, email: null, userId: null };
  }
};

const login = async (email, password) => {
  const res = await api.post('/login', { email, password });
  const token = res.data?.token || res.data;
  if (!token) throw new Error('No token returned by server');

  localStorage.setItem('token', token);

  const { role, email: sub, userId } = parsePayload(token);
  if (role) localStorage.setItem('role', role);
  if (sub) localStorage.setItem('email', sub);
  if (userId) localStorage.setItem('userId', String(userId));

  return { token, role, email: sub, userId };
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('email');
  localStorage.removeItem('userId');
  window.location.href = '/login';
};

const getCurrentUser = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  const { role, email, userId } = parsePayload(token);
  return { role, email, userId };
};

export default { login, logout, getCurrentUser };
