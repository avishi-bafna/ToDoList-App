import React from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import delete_icon from '../assets/delete.png'

const TodoItems = ({text, id, isCompleted, deleteTask, toggleTask}) => {
  return (
    <div onClick={() => toggleTask(id)} className='flex items-center my-3 gap-2'>
        <div className='flex flex-1 items-center cursor-pointer'>
            <img src={isCompleted ? tick : not_tick} alt="tick" className='w-7'></img>
            <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500 ${isCompleted ? 'line-through' : ''}`}>{text}</p>
        </div>
        <img onClick={() => deleteTask(id)} src={delete_icon} alt="" className='w-3.5 cursor-pointer'></img>
    </div>
  )
}

export default TodoItems