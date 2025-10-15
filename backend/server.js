import express from 'express';
import cors from 'cors';
const app = express();

app.use(express.json()); 
app.use(cors());

app.post('/api/auth/signup', (req, res) => {
  const { username, email, password } = req.body;


  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  res.status(201).json({ message: 'User registered successfully' });
});
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Login request body:', req.body);


  if (!email || !password) {
    return res.status(400).json({ message: 'Missing email or password' });
  }

  res.status(200).json({ message: 'Login successful', token: 'fake-jwt-token' });
});
app.get('/api/tasks', (req, res) => {
  const sampleTasks = [
    { id: 1, title: 'Build login form', status: 'pending' },
    { id: 2, title: 'Connect to backend', status: 'done' },
    { id: 3, title: 'Style dashboard with Tailwind', status: 'pending' }
  ];
  const { q, status } = req.query;
  let filtered = sampleTasks;

  if (q) {
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (status) {
    filtered = filtered.filter(task => task.status === status);
  }

  res.json(filtered);
});
app.post('/api/tasks', (req, res) => {
  const { title, status } = req.body;

  if (!title || !status) {
    return res.status(400).json({ message: 'Missing title or status' });
  }

  const newTask = {
    id: Date.now(),
    title,
    status
  };

  console.log('New task created:', newTask);
  res.status(201).json(newTask);
});


app.listen(4000, () => {
  console.log('Backend running on http://localhost:4000');
});
