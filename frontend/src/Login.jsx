import React, { useContext, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import Snackbar from './Snackbar';

import './App.css';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passRe  = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()[\]{}._-])[A-Za-z\d@$!%*?&#^()[\]{}._-]{8,}$/;

export default function Login() {
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [snack, setSnack] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (!emailRe.test(form.email)) return setErr('Enter a valid email');
    if (!passRe.test(form.password)) return setErr('Password must be 8+ with upper, lower, digit, special');
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', form);
      login(data.token);
      setSnack(true);
      setTimeout(() => nav('/dashboard', { replace: true }), 700);
    } catch (ex) {
      setErr(ex?.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <h2>Log in</h2>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        {err && <div className="auth-error">{err}</div>}
        <button type="submit">Login</button>
        <div className="auth-foot">New here? <Link to="/signup">Create an account</Link></div>
      </form>
      <Snackbar open={snack} message="Login successful! Redirecting..." onClose={() => setSnack(false)} />
    </div>
  );
}
