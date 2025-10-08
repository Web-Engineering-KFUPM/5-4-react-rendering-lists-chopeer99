import { useState } from "react";
import TaskItem from "./TaskItem";

export default function CourseCard({ course, index, onMutateCourse }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  
  
  const allTasksDone = course.tasks.length > 0 && course.tasks.every(task => task.isDone);
  const noTasks = course.tasks.length === 0;


  
  function toggleTask(id) {
    onMutateCourse(index, tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  }

  
  function deleteTask(id) {
    onMutateCourse(index, tasks => tasks.filter(task => task.id !== id));
  }

  
  function addTask(e) {
    e.preventDefault();

    if (!title || !date) return; 
    
    
    const id = Date.now(); 

    const newTask = { 
      id, 
      title, 
      dueDate: date, 
      isDone: false 
    };

    onMutateCourse(index, tasks => [...tasks, newTask]);

    // Reset form fields
    setTitle("");
    setDate("");
  }

  return (
    <article className="course card">
      <header className="cardHeader">
        <h2>{course.title}</h2>
        {/* TASK 3, Part A: "All caught up" badge when all tasks are done */}
        {allTasksDone && (
          <span className="badge success">All caught up!</span>
        )}
      </header>
      
      {/* TASK 3, Part A: Ternary operator for 'No tasks yet' message vs. task list */}
      {noTasks ? (
        <p className="noTasks">No tasks yet. Add your first one below.</p>
      ) : (
        <ul className="tasks">
          {/* TASK 2: Render all tasks using .map() */}
          {course.tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
      
      <form onSubmit={addTask} className="newTask">
        <input
          className="titleField"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Task title"
          aria-label="Task title"
        />
        <div className="dateRow">
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            aria-label="Due date"
          />
          <button type="submit" className="primary">Add</button>
        </div>
      </form>
    </article>
  );
}