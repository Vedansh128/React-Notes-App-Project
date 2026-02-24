import React from 'react'
import { useState } from 'react'
import sticky from './assets/Sticky-Notes-PNG-File-Download-Free.png'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];
    copyTask.push({
      title: title,
      details: details
    })
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

   const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
   }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
      submitHandler(e)
      }}
       className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
    
         <h1 className='text-3xl font-bold'>Add Notes</h1>

        <input id='details'
          type='text'
          placeholder='Enter Notes Heading'
          className='px-5 w-full py-2 font-medium border-2 outline-none rounded'
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          />

          <textarea id='Notes'
             type='text'
             className='px-5 w-full font-medium h-30 py-2 flex items-start flex-row border-2 outline-none rounded'
              placeholder='Enter Notes Description'
              value={details}
              onChange={(e)=>setDetails(e.target.value)}/>

            <button className='bg-white active:scale-95 font-medium text-black px-5 py-2 rounded w-full'>Add Notes</button>  
        
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-3xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-[90%] overflow-y-auto'>
        {task.map(function(elem, idx){

          return <div
  key={idx}
  className="relative flex flex-col justify-between h-50 w-40 rounded-xl bg-cover bg-center"
  style={{ backgroundImage: `url(${sticky})` }}
>
          <div>
            <h2 className='text-black font-bold p-2 text-lg leading-tight'>{elem.title}</h2>
            <p className='text-l mt-2 p-2  text-black'>{elem.details}</p>
          </div>
            <button onClick={()=>deleteNote(idx)} className='cursor-pointer active:scale-95 w-3/5 ml-7 mb-4 bg-red-500 text-white px-3 py-1 rounded'>Delete</button>
          </div>
        })}
        </div>
      </div>
     </div>
  )
}

export default App

