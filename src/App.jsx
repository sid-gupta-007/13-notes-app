import React from 'react';
import { useState } from 'react';
import { X } from 'lucide-react';

const App = () => {

const [title, setTitle] = useState('')
const [detail,setDetail] = useState('')

const [task, setTask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault()
    // console.log('form submitted');
    // console.log(title,'\n',detail)
    
    const copyTask =[...task]
    copyTask.push({title,detail})
    setTask(copyTask)

    setTitle('')
    setDetail('')
    
  }

  const deleteNote=(idx)=>{
    const copyTask = [...task];
    // console.log(copyTask[idx]);

    copyTask.splice(idx,1)

    setTask(copyTask)
  }
  
  return (
    <div className='h-screen lg:flex bg-black text-amber-50 '>
      <form onSubmit={(e)=>{submitHandler(e)}} className='flex  items-start  p-10 gap-4  flex-col lg:w-1/2'  >
       <h1 className='text-3xl font-bold '>Add Notes</h1>

      {/* first input */}
      <input 
      type="text" 
      placeholder='enter heading'
      className='px-5 py-2 border-2 w-full outline-none rounded font-medium' 
      value={title}
      onChange={(e)=>{
        setTitle(e.target.value)
      }}
      />

      {/* detailed input */}
      <textarea 
      type="text"
      placeholder='write details'
       className='px-5 h-32 py-2 border-2 outline-none w-full rounded font-medium' 
       value={detail}
       onChange={(e)=>{
        setDetail(e.target.value)
       }}
      />
      <button className='bg-white text-black px-5 outline-none py-2 w-full  rounded font-medium hover:bg-green-100 active:bg-green-900 active:text-white'>Add Note</button>
      </form>
      <div className='lg:border-l p-10 lg:w-1/2'>
      <h1 className='text-3xl font-bold '>Your Notes</h1>
      <div className='flex flex-wrap gap-5 mt-5 h-[90%] overflow-auto touch-action:pan-y justify-start'>
        {task.map(function(elem,idx){
          return <div className=" relative h-52 w-40 rounded-xl bg-cover py-9 px-4 text-black bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">

            <h2 onClick={()=>{
              deleteNote(idx)
            }

            } 
            className='absolute top-5 right-5 bg-red-500 p-0.1 rounded-full text-xxs cursor-pointer active:bg-red-950 hover:bg-amber-400 active:text-amber-100'><X /></h2> 
            <h3 className='underline leading-tight font-bold text-xl'>{elem.title}</h3>
            <p className='mt-2 leading-tight font-light text-xs text-gray-700'>{elem.detail}</p>
          </div>
        })}
      
      

      </div>
      </div>
      </div>
  )
}

export default App