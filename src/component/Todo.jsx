import React, { useState } from 'react'

function Todo() {

 const [input, setInput] = useState()
 const [task, setTask] = useState([])

 const [Edit, setEditTask] = useState(null)

   const addTask = ()=>{
        if(input.trim()==='') return
   

         if(Edit !==null){
              const updatedTask = [...task]
                 updatedTask[Edit] = input
                   setTask(updatedTask)
                   setEditTask(null)
         }else{
               setTask(prev => [...prev, input]);
         }
           
            setInput('')
     }

   const DeleteTask = (index)=>{
         setTask(task.filter((taskValue,i)=> i!==index))
        }


        const EditTask = (index)=>{
          setEditTask(index);
           setInput(task[index])
            
        };



  return (
    <div className=' h-screen w-screen flex flex-col items-center pt-20 bg-gray-600 '>
          <div className="flex gap-2">
          <input type='text' placeholder='Enter task' value={input} onChange={e =>setInput(e.target.value)}
          className=' w-100 bg-gray-900 text-white p-3 rounded-md' ></input> 
          
          <button onClick={addTask} className='bg-green-600 px-5 py-3 rounded-md' >
           {Edit !==null ? "save" :" Add"}</button> </div>
           
           <ul className=' mt-6 space-y-3'>
            {task.map((t,i)=><li key={i} className='bg-blue-900 p-3 max-w-md text-white rounded-md flex justify-between items-center gap-3'>{t}
             <div className='flex gap-2'>
            <button onClick={()=>EditTask(i)}  className='bg-green-600 px-3 py-1 rounded-md' >Edit</button> 
            <button onClick={()=>DeleteTask(i)} className='bg-green-600 px-3 py-1 rounded-md'>Delete</button>
            </div>
            </li>)}  
           
           </ul>        
    </div>
  )
}

export default Todo
