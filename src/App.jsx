import { useState } from 'react'
import Card from './Card';
import Button from './Button';
import Input from './Input';
import './App.css'

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");

  const addTask = () => {
    if (taskName.trim() === "" || deadline.trim()==="") return;

    setTasks((prevTasks) => [...prevTasks, {name:taskName , deadline:deadline , description: description} ]);
    setTaskName("");
    setDeadline(""); 
    setDescription(""); 
  };

  const deleteTask = (index) => {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
  if (taskName.trim() === "" || deadline.trim()==="") return;
  setTasks((prevTasks) =>
    prevTasks.map((task, i) =>
      i === index
        ? {
            name: (taskName=="") ? name : taskName,
            deadline: deadline,
            description: description,
          }
        : task
      )
    );
  };

  return (
    <div className="main-container" style={{ padding: "20px", fontFamily: "Times New Roman" }}>
      <h2>Task Tracker</h2>

      <div className='input'>
      <Input 
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Enter a task"
      />
      <Input 
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter a Description"
      />
      <Button text="Add a Task" func={addTask}/>
      <Input 
        type = "datetime-local"
        value = {deadline}
        onChange= {(e) => setDeadline(e.target.value)}
      />
      </div>

      <div className='Cards-Cont'>
      {tasks.map((task, index) =>
      <Card key={index} task={task.name} desc={task.description} deadline={task.deadline} 
      onDelete={() => deleteTask(index)} onEdit={() => editTask(index)}/>
      )} 
      </div>
    </div>
  );
}

export default App
