import React, { useState } from 'react';
import API from '../services/api';

const TaskForm=({ onCreated })=> {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Title required');
    setError(null);
    try {
     await API.post('/tasks', {
  title: formData.title,
  status: formData.status
});
      setTitle(''); setDescription('');
      onCreated();
    } catch (err) {
      setError('Could not create task');
    }
  };

  return (
    <form onSubmit={submit} className="space-y-2 mb-6">
      <div className="flex gap-2">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" className="flex-1 p-2 border rounded" />
        <select className="p-2 border rounded" name="status" disabled>
          <option>pending</option>
        </select>
      </div>
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (optional)" className="w-full p-2 border rounded" />
      {error && <div className="text-red-600">{error}</div>}
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Task</button>
    </form>
  );
}

export default TaskForm