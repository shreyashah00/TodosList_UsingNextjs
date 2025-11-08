'use client'

import React, { useState, useEffect } from 'react'

const Page = () => {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [mainTask, setMainTask] = useState([])
  const [editIndex, setEditIndex] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks")
    if (savedTasks) {
      setMainTask(JSON.parse(savedTasks))
    }
    setIsLoaded(true) 
  }, [])


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(mainTask))
  }, [mainTask])

  const submitHandler = (e) => {
    e.preventDefault()

    if (editIndex !== null) {
      const updatedTasks = [...mainTask]
      updatedTasks[editIndex] = { title, desc }
      setMainTask(updatedTasks)
      setEditIndex(null)
    } else {
      setMainTask([...mainTask, { title, desc }])
    }

    setTitle("")
    setDesc("")
  }

  const deleteHandler = (index) => {
    const copy = [...mainTask]
    copy.splice(index, 1)
    setMainTask(copy)
  }

  const editHandler = (index) => {
    const taskToEdit = mainTask[index]
    setTitle(taskToEdit.title)
    setDesc(taskToEdit.desc)
    setEditIndex(index)
  }

  let renderTask

  if (!isLoaded) {
    renderTask = <p className="text-center text-gray-400 italic">Loading...</p>
  } else if (mainTask.length === 0) {
    renderTask = <p className="text-center text-gray-400 italic">No Task Available</p>
  } else {
    renderTask = mainTask.map((t, i) => (
      <li
        key={i}
        className="flex justify-between items-center p-4 mb-3 bg-gray-700 rounded shadow hover:bg-gray-600 transition-colors"
      >
        <div>
          <h5 className="font-bold text-lg text-white">{t.title}</h5>
          <p className="text-gray-200">{t.desc}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => editHandler(i)}
            className="bg-yellow-500 hover:bg-yellow-400 px-4 py-2 rounded text-white font-semibold transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => deleteHandler(i)}
            className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded text-white font-semibold transition-colors"
          >
            Delete
          </button>
        </div>
      </li>
    ))
  }

  return (
    <>
      <h1 className='bg-black text-white p-6 text-5xl font-extrabold text-center'>
        My Todo List
      </h1>

      <form
        onSubmit={submitHandler}
        className="flex flex-col md:flex-row items-center justify-center gap-4 p-6"
      >
        <input
          type="text"
          className='text-lg md:text-2xl border border-gray-400 rounded px-4 py-3 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500'
          placeholder='Enter Title here'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          className='text-lg md:text-2xl border border-gray-400 rounded px-4 py-3 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500'
          placeholder='Enter Description here'
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />

        <button
          className='bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded font-bold text-lg transition-colors w-full md:w-auto'
          type='submit'
        >
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      <hr className="my-4 border-gray-600" />

      <div className='p-6 bg-gray-800 rounded shadow-md max-w-3xl mx-auto'>
        <ul>{renderTask}</ul>
      </div>
    </>
  )
}

export default Page
