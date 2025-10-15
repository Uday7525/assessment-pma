import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import API from '../services/api';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
const Dashboard=()=>{
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');

  const fetchTasks = async () => {
    const params = {};
    if (q) params.q = q;
    if (status) params.status = status;
    const { data } = await API.get('/tasks', { params });
    setTasks(data);
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Hello, {user?.name}</h2>
          <div className="text-sm text-gray-600">{user?.email}</div>
        </div>
        <button onClick={logout} className="px-3 py-2 border rounded">Logout</button>
      </div>

      <div className="mt-6">
        <div className="flex gap-2 mb-4">
          <input placeholder="Search tasks..." value={q} onChange={e=>setQ(e.target.value)} className="p-2 border rounded flex-1" />
          <select value={status} onChange={e=>setStatus(e.target.value)} className="p-2 border rounded">
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="done">Done</option>
          </select>
          <button onClick={fetchTasks} className="px-3 py-2 border rounded">Search</button>
        </div>

        <TaskForm onCreated={fetchTasks} />
        <TaskList tasks={tasks} onChanged={fetchTasks} />
      </div>
    </div>
  );
}

export default Dashboard