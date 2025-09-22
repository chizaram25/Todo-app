import React, { useEffect, useState } from "react";
import background from "../assets/images/bg-desktop-dark.jpg";
import SunImage from "../assets/images/icon-sun.svg";
import CancelImage from "../assets/images/icon-cross.svg";

const Home = () => {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTask = localStorage.getItem("todoList");
    return savedTask ? JSON.parse(savedTask) : [];
  });
  // all | active | completed
  const [filter, setFilter] = useState("all"); 

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(tasks));
  }, [tasks]);

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTasks([...tasks, newTodo]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTodo = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-slate-900">
      {/* Background */}
      <img
        src={background}
        className="w-full h-64 object-cover absolute top-0 left-0 -z-20"
        alt="background"
      />

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center w-[60%] mx-auto pt-20">
        <h1 className="text-white text-3xl font-bold tracking-[0.5em]">TO DO</h1>
        <img src={SunImage} alt="Theme Toggle" className="cursor-pointer" />
      </div>

      {/* Input */}
      <div className="relative z-10 flex justify-center mt-10">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Create a new todo"
          className="w-[60%] px-3 py-3 rounded bg-slate-800 text-white border outline-none"
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button
          onClick={addTodo}
          className="ml-2 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <div className="relative z-10 h-full w-[60%] mx-auto mt-10 bg-slate-950 text-white rounded shadow-lg">
        <ul>
          {filteredTasks.map((taskItem) => (
            <li
              key={taskItem.id}
              className="flex justify-between items-center border-b border-slate-700 px-5 py-3"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={taskItem.completed}
                  onChange={() => toggleComplete(taskItem.id)}
                  className="cursor-pointer accent-blue-500"
                />
                <span
                  className={
                    taskItem.completed
                      ? "line-through text-gray-500"
                      : "text-white"
                  }
                >
                  {taskItem.text}
                </span>
              </div>
              <img
                src={CancelImage}
                alt="delete"
                className="w-5 h-5 cursor-pointer"
                onClick={() => deleteTodo(taskItem.id)}
              />
            </li>
          ))}
        </ul>

        {/* Footer Controls */}
        <div className="flex justify-between px-5 py-3 text-zinc-400 text-sm">
          <span>{tasks.filter((t) => !t.completed).length} items left</span>
          <div className="hidden lg:flex space-x-4">
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("active")}>Active</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
          </div>
          <button onClick={clearCompleted}>Clear Completed</button>
        </div>
      </div>

      {/* Mobile Filter */}
      <div className="flex justify-center py-3 bg-slate-950 w-[60%] mx-auto border border-slate-700 text-zinc-400 mt-5 lg:hidden space-x-6">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
    </div>
  );
};

export default Home;
