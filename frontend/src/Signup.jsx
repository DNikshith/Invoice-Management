import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './App.css';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passRe  = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()[\]{}._-])[A-Za-z\d@$!%*?&#^()[\]{}._-]{8,}$/;

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [ok, setOk] = useState('');

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setOk('');
    if (!emailRe.test(form.email)) return setErr('Enter a valid email');
    if (!passRe.test(form.password)) return setErr('Password must be 8+ with upper, lower, digit, special');
    try {
      await axios.post('http://localhost:5000/api/auth/signup', form);
      setOk('Signup successful! Please log in.');
      setTimeout(() => nav('/login', { replace: true }), 800);
    } catch (ex) {
      setErr(ex?.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <h2>Create account</h2>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        {err && <div className="auth-error">{err}</div>}
        {ok && <div className="auth-ok">{ok}</div>}
        <button type="submit">Sign up</button>
        <div className="auth-foot">Already have an account? <Link to="/login">Log in</Link></div>
      </form>
    </div>
  );
}
