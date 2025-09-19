// components/LoginComponent.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';


const LoginComponent = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
//     localStorage.setItem("token", response.data.token);
// localStorage.setItem("role", response.data.role);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await authService.login(email, password);
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      setErr(error.response?.data || error.message || 'Login failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div className="mb-2">
          <input className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <input className="form-control" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary" type="submit">Login</button>
        {err && <div className="text-danger mt-2">{err}</div>}
      </form>
      <div className="mt-3"><small>Use registered user / seeded user.</small></div>
    </div>
  );
};

export default LoginComponent;
