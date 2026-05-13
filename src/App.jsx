import React, { useState } from 'react'

const App = () => {

  const [text, setText] = useState('')
  const [textarea, setTextarea] = useState('')

  const [task, setTask] = useState([])

    const submitHandler =(e) =>{
      e.preventDefault()
     
      const copyTask = [...task];
      copyTask.push({text,textarea})
      setTask(copyTask)
      console.log(copyTask);
      

      setText('')
      setTextarea('')
    }

    const deleteNote =(idx)=>{
      const copyTask = [...task]
      copyTask.splice(idx,1)
      setTask(copyTask)
    }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
     

      <form onSubmit={(e)=>{
        submitHandler(e)

      }}
      className='flex items-start lg:w-1/2 gap-4 p-10 flex-col' >

      <h1 className='text-xl font-bold'>Add Notes</h1>

        {/* PEHLA INPUT FOR HEADING */}

       <input value={text} onChange={(e)=>{setText(e.target.value)}} 
       type="text" 
        placeholder='Enter Nots Heading' 
        className='px-5 py-2 w-full font-medium border-2 rounded outline-none'/>
 
 {/* DETAILED VALA INPUT */}

      <textarea value={textarea} onChange={(e)=>{setTextarea(e.target.value)}}
      type="text" 
      className='px-5 h-32 w-full font-medium flex items-start flex-row py-2 border-2 outline-none rounded '
      placeholder='Write details'
      
      />
      <button className='bg-white active:scale-95 font-medium outline-none w-full text-black px-5 py-2 rounded'>Add Note</button>
    

      </form>
      <div className='lg:w-1/2 p-10 lg:border-l-2'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
        {task.map(function(elem,idx){

         return <div key={idx} className=' relative h-52 w-40 bg-cover text-black py-8 px-4 rounded-2x-l flex flex-col justify-between bg-[url("https://imgs.search.brave.com/t7t6y8AZKnJt8foJt40LFZCUf70uaOFjWnu2SekcKkY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTEv/Mjg2Lzk2My9zbWFs/bC93aGl0ZS1ub3Rl/LWJvb2stcGFwZXIt/cG5nLnBuZw")]'>
           <div>
            <h3 className='leading-tight text-lg font-bold'>{elem.text}</h3>
            <p className='mt-2 leading-tight text-xs  font-semibold text-gray-600'>{elem.textarea}</p>
      </div>
      <button onClick={() =>{
        deleteNote(idx)
      }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs text-white rounded font-bold'>Delete</button>
      </div>
        })}
        </div>
      </div>
    </div>
  )
}

export default App
