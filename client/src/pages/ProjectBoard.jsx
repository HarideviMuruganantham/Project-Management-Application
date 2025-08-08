import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from '../components/TaskCard';

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done', title: 'Done' }
];

export default function ProjectBoard(){
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasksByCol, setTasksByCol] = useState({ todo: [], inprogress: [], done: [] });
  const [newTask, setNewTask] = useState('');

  useEffect(()=>{ if (id) fetchProject(); }, [id]);

  const fetchProject = async ()=>{
    try{
      const res = await api.get(`/api/projects/${id}`);
      setProject(res.data.project);
      const grouped = { todo: [], inprogress: [], done: [] };
      res.data.tasks.forEach(t=> grouped[t.status].push(t));
      setTasksByCol(grouped);
    }catch(err){ console.error(err); }
  };

  const addTask = async (e) =>{
    e.preventDefault();
    if (!newTask) return;
    try{
      const res = await api.post(`/api/projects/${id}/tasks`, { title: newTask, status: 'todo' });
      setTasksByCol(s=> ({ ...s, todo: [...s.todo, res.data] }));
      setNewTask('');
    }catch(err){ console.error(err); }
  };

  const onDragEnd = async (result) =>{
    const { source, destination, draggableId } = result;
    if (!destination) return;
    const fromCol = source.droppableId;
    const toCol = destination.droppableId;
    const fromIndex = source.index;
    const toIndex = destination.index;
    if (fromCol === toCol && fromIndex === toIndex) return;

    const task = tasksByCol[fromCol][fromIndex];
    const newFrom = Array.from(tasksByCol[fromCol]);
    newFrom.splice(fromIndex,1);
    const newTo = Array.from(tasksByCol[toCol]);
    newTo.splice(toIndex,0,task);

    setTasksByCol({...tasksByCol, [fromCol]: newFrom, [toCol]: newTo});

    try{
      await api.put(`/api/projects/tasks/${draggableId}`, { status: toCol, position: toIndex });
      fetchProject();
    }catch(err){ console.error(err); fetchProject(); }
  };

  if (!project) return <div>Loading project...</div>;

  return (
    <div>
      <h2>{project.name}</h2>
      <p>{project.description}</p>

      <form onSubmit={addTask} className="add-task-form">
        <input placeholder="New task title" value={newTask} onChange={e=>setNewTask(e.target.value)} />
        <button type="submit">Add Task</button>
      </form>

      <div className="board">
        <DragDropContext onDragEnd={onDragEnd}>
          {COLUMNS.map(col => (
            <Droppable droppableId={col.id} key={col.id}>
              {(provided) => (
                <div className="column" ref={provided.innerRef} {...provided.droppableProps}>
                  <h3>{col.title}</h3>
                  {tasksByCol[col.id].map((task, index) => (
                    <Draggable draggableId={task._id} index={index} key={task._id}>
                      {(prov) => (
                        <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps}>
                          <TaskCard task={task} />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </DragDropContext>
      </div>
    </div>
  );
}
