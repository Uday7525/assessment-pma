import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../contexts/AuthContext';

const Signup=() =>{
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
    const response = await API.post('/auth/signup', {
      username: 'uday',
      email: 'uday@example.com',
      password: 'securepassword123'
    });
    console.log(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-6 rounded shadow">
        <h1 className="text-2xl mb-4">Sign Up</h1>
        <form onSubmit={submit} className="space-y-4">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full p-2 border rounded" />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded" />
          {error && <div className="text-red-600">{error}</div>}
          <button className="w-full py-2 rounded bg-green-600 text-white">Create account</button>
        </form>
        <div className="mt-4 text-sm">
          Already have an account? <a className="text-blue-600" href="/login">Login</a>
        </div>
      </div>
    </div>
  );
}

export default Signup