import React from 'react';

export default function TaskCard({ task }){
  return (
    <div className="task-card">
      <h4>{task.title}</h4>
      {task.description && <p className="muted">{task.description}</p>}
    </div>
  );
}
