import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard({ user }) {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const navigate = useNavigate();

  useEffect(()=>{
    if (!user) return;
    fetchProjects();
  }, [user]);

  const fetchProjects = async ()=> {
    try {
      const res = await api.get('/api/projects');
      setProjects(res.data);
    } catch (err) { console.error(err); }
  };

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/api/projects', { name, description: desc });
      setProjects([res.data, ...projects]);
      setName(''); setDesc('');
      navigate(`/projects/${res.data._id}`);
    } catch (err) { console.error(err); }
  };

  if(!user) return (
    <div className="center-card">
      <h3>Welcome to CollabFlow</h3>
      <p>Please <a href="/login">login</a> or <a href="/register">register</a></p>
    </div>
  );

  return (
    <div>
      <h2>Your projects</h2>
      <form onSubmit={create} className="create-form">
        <input placeholder="Project name" value={name} onChange={e=>setName(e.target.value)} required />
        <input placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button type="submit">Create</button>
      </form>
      <div className="projects-grid">
        {projects.map(p=> (
          <Link to={`/projects/${p._id}`} key={p._id} className="project-card">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
