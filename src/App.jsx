import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([]) //made an array which will have title and details

  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({title,details})
    setTask(copyTask)
    
    // console.log(copyTask)
    // console.log(task)

    setTitle('') // jisse on reload empty ho jaye input box
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]

    // console.log(copyTask[idx]) // ye idx ka object pass karega (kya value hai usme)
    // console.log(idx)
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  
  return (
    <div className='lg:flex lg:justify-between bg-pink-300 text-pink-800'>

      <form className='flex flex-col gap-12 lg:w-1/2 h-screen p-6' onSubmit= {
        (e) => {submitHandler(e)}
        }>

        <h2 className='text-5xl font-bold mt-5'>Add Notes</h2>

        {/* HEADING */}
        <input type='text'
         placeholder='Enter Heading here' 
         className='text-2xl p-5 rounded-2xl border border-pink-600'
         value = {title}
         onChange={(e) => {
         setTitle(e.target.value)}
        }
         />

        {/* BODY */}
        <textarea type='text'
        placeholder='Enter Notes here'
        className='h-80 w-full text-2xl p-5 rounded-2xl border border-pink-600'
        value={details}
        onChange={(e) => {
          setDetails(e.target.value)
          }
        }
        />
        <button className='active:scale-95 active:border active:bg-pink-400 shadow-lg p-5 rounded-2xl border border-black bg-pink-500 text-3xl'>Add Note</button>
        </form>

        <div className='lg:w-1/2 p-10'>
          <h1 className='text-5xl font-bold'>Recent Notes</h1>
        {/* content  */}
          <div className='flex flex-wrap items-start justify-start gap-8 overflow-auto mt-12 h-[90%]'>  
            {task.map(function(elem,idx){
              return <div key = {idx} className=" flex flex-col justify-between item-start box1 h-60 w-50 rounded-3xl p-3 bg-center bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/030/776/248/small/pink-note-paper-clip-note-paper-with-transparent-background-png.png')]" >
                <div>
                <h3 className='leading-tight text-lg font-bold pt-6 pl-6'>{elem.title}</h3>
                <p className='ml-6 leading-tight text-xs font-semibold text-black'>      {elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='cursor-pointer active:scale-95 border border-black active:border active:border-gray-600 bg-pink-500 text-white mb-6 mr-18 p-1 rounded font-bold text-xs'>Delete</button>
              </div>
            })
            }
          </div>
        </div>
    </div>
  )
}

export default App