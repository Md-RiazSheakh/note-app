import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const UpdateNote = ({isDark}) => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
  
    const navigate = useNavigate()
    const params = useParams()

    const handleNote = (e)=>{
        e.preventDefault()
        axios.post('http://localhost:8000/note/',{
            title,content
        })
        .then((res)=>{
            console.log(res)
            navigate('/')
        })
        .catch((err)=>{
            console.log(err)
        })
    }

    const getData = ()=>{
        axios.get('http://localhost:8000/note/'+params.id)
        .then((res)=>{
        console.log(res.data.note)
        setTitle(res.data.note.title)
        setContent(res.data.note.content)
        })
        .catch((err)=>{
        console.log(err)
        })
    }
    
    useEffect(()=>{
        getData()
    },[])

    return (
      <div className={isDark ? 'flex justify-center items-center h-[90vh] bg-gray-900 text-white':'flex justify-center items-center h-[90vh]'}>
        <form onSubmit={handleNote} className={isDark? 'w-[40%] p-4 bg-gray-800 rounded-xl flex flex-col items-center':'w-[40%] p-4 bg-white shadow-[0_0_20px_rgba(0,0,0,0.5)] rounded-xl flex flex-col items-center'}>
          <h2 className={isDark? 'text-blue-400 my-2 font-bold text-xl':'text-blue-600 my-2 font-bold text-xl'}>Create a New Note</h2>
          <input value={title} type="text" placeholder='Title' className={isDark? 'outline-blue-600 px-2 w-full my-1 rounded-lg py-1 bg-gray-700':'outline-blue-600 px-2 w-full my-1 rounded-lg py-1 bg-gray-200'} onChange={(e)=>{setTitle(e.target.value)}} />
          <textarea value={content} type="text" placeholder='Content...' className={isDark ? 'outline-blue-600 rounded-lg p-2 w-full my-1 bg-gray-700':'outline-blue-600 rounded-lg p-2 w-full my-1 bg-gray-200'} onChange={(e)=>{setContent(e.target.value)}} rows={10}/>
          <button className={isDark? 'w-full bg-blue-600 px-8 rounded-lg py-1 my-2 text-white font-semibold':'border w-full bg-green-600 px-8 rounded-lg py-1 my-2 text-white font-semibold'}>Add Note</button>
        </form>
      </div>
    )
}

export default UpdateNote
