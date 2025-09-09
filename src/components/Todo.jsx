import React, { useRef, useState } from "react";
import todo_icon from "../assets/todo_icon.png";
import TodoItems from "./TodoItems";
import { useEffect } from "react";

const Todo = () => {
  const [toDoList, setToDoList] = useState(localStorage.getItem("toDoList") ? JSON.parse(localStorage.getItem("toDoList")) : []);

  const inputRef = useRef();

  const addTask = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") return null;
    const newTodo = {
      id: Date.now(),
      text: inputText,
      isCompleted: false,
    };
    setToDoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTask = (id) => {
    setToDoList((prev) => prev.filter((item) => item.id !== id));
  }

  const toggleTask = (id) => {
    setToDoList((prev) => prev.map((item) => item.id === id ? {...item, isCompleted: !item.isCompleted} : item));
  }

  useEffect(() => {
    localStorage.setItem("toDoList", JSON.stringify(toDoList));
  }, [toDoList])

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl">
      <div className="flex items-center justify-center mt-7 gap-2">
        <img src={todo_icon} alt="todo_icon" className="w-10 h-10"></img>
        <h1 className="text-3xl font-bold">To-do List</h1>
      </div>

      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input
          ref={inputRef}
          className="bg-transparent border-none outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600"
          type="text"
          placeholder="Add your task"
        />
        <button
          onClick={addTask}
          className="border-none rounded-full bg-orange-400 w-32 h-14 text-white text-lg font-medium cursor-pointer"
        >
          Add +
        </button>
      </div>

      <div>
        {toDoList.map((item, index) => {
          return <TodoItems key={index} text={item.text} id={item.id} isCompleted={item.isCompleted} deleteTask={deleteTask} toggleTask={toggleTask}/>
        })}
      </div>
    </div>
  );
};

export default Todo;
