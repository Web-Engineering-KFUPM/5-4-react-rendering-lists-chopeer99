import { useState } from "react";
import TaskItem from "./TaskItem";

export default function CourseCard({ course, index, onMutateCourse }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  
  // Helper variables for conditional rendering (Task 3, Part A)
  const noTasks = course.tasks.length === 0;
  const allTasksDone = !noTasks && course.tasks.every(task => task.isDone);


  // 📘 TASK 4 — PART A (Anchor): Implement toggle using onMutateCourse + .map()
  function toggleTask(id) {
    // TODO: toggle the task with this id
    onMutateCourse(index, tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  }

  // 📘 TASK 4 — PART A (Anchor): Implement delete using onMutateCourse + .filter()
  function deleteTask(id) {
    // TODO: delete the task with this id
    onMutateCourse(index, tasks => tasks.filter(task => task.id !== id));
  }

  // 📘 TASK 4 — PART A (Anchor): Implement add using onMutateCourse
  function addTask(e) {
    e.preventDefault();

    if (!title || !date) return;
    
    // TODO: create a new task { id, title, dueDate: date, isDone: false }
    const newTask = { 
      id: Date.now(), 
      title, 
      dueDate: date, 
      isDone: false 
    };

    // TODO: append it to existing tasks and reset inputs
    onMutateCourse(index, tasks => [...tasks, newTask]);
    setTitle("");
    setDate("");
  }

  return (
    <article className="course card">
      <header className="cardHeader">
        <h2>{course.title}</h2>
        {/* 🟩 PART A (Anchor): Show "All caught up" badge when ALL tasks are done (logical &&) */}
        {allTasksDone && (
          <span className="badge success">All caught up!</span>
        )}
      </header>


      {/* 🟩 PART A (Anchor): If NO tasks → show message; ELSE → render the list (ternary ?: ) */}
      {noTasks ? (
        <p className="noTasks">No tasks yet. Add your first one below.</p>
      ) : (
        <section className="tasksSection">
          {/* 📘 TASK 2 — Render Tasks for Each Course */}
          {/* 🔎 Anchor: You’ll write your code right inside this list. */}
          <ul className="tasks">
            {/* TODO: course.tasks.map(task => <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />) */}
            {course.tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        </section>
      )}

      {/* Add Form (provided) */}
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