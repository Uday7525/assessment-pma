import React from 'react';
import API from '../services/api';

const TaskList=({ tasks, onChanged })=> {
  const del = async (id) => {
    if (!confirm('Delete this task?')) return;
    await API.delete(`/tasks/${id}`);
    onChanged();
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'pending' ? 'done' : 'pending';
    await API.put(`/tasks/${task.id}`, { ...task, status: newStatus });
    onChanged();
  };

  return (
    <div>
      {tasks.length === 0 && <div className="text-gray-500">No tasks</div>}
      <ul className="space-y-2 mt-4">
        {tasks.map(t => (
          <li key={t.id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <div className="font-medium">{t.title}</div>
              {t.description && <div className="text-sm text-gray-600">{t.description}</div>}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>toggleStatus(t)} className="px-2 py-1 border rounded">{t.status}</button>
              <button onClick={()=>del(t.id)} className="px-2 py-1 border rounded text-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TaskList