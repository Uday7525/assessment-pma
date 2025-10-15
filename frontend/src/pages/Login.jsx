import React, { useContext, useState } from 'react';
import { Form, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../contexts/AuthContext';

const Login=()=> {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const[formData,setFormData]=useState({
    email:'',
    password:''
  })
  const [error, setError] = useState(null);
  const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};
const submit = async (e) => {
  e.preventDefault();
  setError(null);
  try {
    const { data } = await API.post('/auth/login', {
      email: formData.email,
      password: formData.password
    });
    console.log('Login response:', data); 
    await login(data);
    navigate('/');
  } catch (err) {
    console.error('Login error:', err.response?.data || err.message);
    setError(err.response?.data?.message || 'Login failed');
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-6 rounded shadow">
        <h1 className="text-2xl mb-4">Login</h1>
        <form onSubmit={submit} className="space-y-4">
          <input value={formData.email} onChange={handleChange}  name='email' placeholder="Email" className="w-full p-2 border rounded" />
          <input value={formData.password} onChange={handleChange} name='password' type="password" placeholder="Password" className="w-full p-2 border rounded" />
          {error && <div className="text-red-600">{error}</div>}
          <button className="w-full py-2 rounded bg-blue-600 text-white">Login</button>
        </form>
        <div className="mt-4 text-sm">
          Don't have an account? <a className="text-blue-600" href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}

export default Login