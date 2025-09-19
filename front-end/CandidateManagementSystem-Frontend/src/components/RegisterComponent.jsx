// components/RegisterComponent.jsx
import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const RegisterComponent = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Recruiter'); // default
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register', { email, password, role });
      alert('Registered successfully — please login');
      navigate('/login');
    } catch (error) {
      setErr(error.response?.data || error.message || 'Registration failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <input className="form-control" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div className="mb-2">
          <select className="form-control" value={role} onChange={e => setRole(e.target.value)}>
            <option>Recruiter</option>
            <option>Hiring_Manager</option>
            <option>Admin</option>
            <option>Candidate</option>
          </select>
        </div>
        <button className="btn btn-success" type="submit">Register</button>
        {err && <div className="text-danger mt-2">{err}</div>}
      </form>
    </div>
  );
};

export default RegisterComponent;
