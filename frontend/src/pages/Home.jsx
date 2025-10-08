import React, { useEffect, useState } from 'react'
import { VscPinned } from "react-icons/vsc";
import { IoIosAdd } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MdPushPin } from "react-icons/md";

const Home = ({isDark}) => {
  const [Note, setNote] = useState([])
  const [noData, setNoData] = useState(false)
  const [countData, setCountData] = useState(false)

  const navigate = useNavigate()

  const handleNote = ()=>{
    navigate('/add-note')
  }

  const handleUpdate = (id)=>{
    navigate('/update-note/'+id)
  }

  const getData = ()=>{
    axios.get('http://localhost:8000/note/')
    .then((res)=>{
      console.log(res.data.note)
      setNote(res.data.note)
    })
    .catch((err)=>{
      console.log(err)
    })
  }
  
  useEffect(()=>{
    console.log('use')
    getData()
    getCountData()
  },[])

  const handleDetail = (id)=>{
    navigate('/detail/'+id)
  }

  const handleDelete = (id)=>{
    if (window.confirm('Are you sure?')) {
      axios.delete('http://localhost:8000/note/'+id)
      .then((res)=>{
        console.log(res)
        getData()
      })
      .catch((err)=>{
        console.log(err)
      })
    }
  }

  const pinNote = (id)=>{
    axios.put('http://localhost:8000/note/'+id+'/pin')
    .then((res)=>{
      console.log(res.data.pin)
    })
    .catch((err)=>{
      console.log(err)
    })
  }

  const getCountData = ()=>{
    axios.get('http://localhost:8000/note/get/count')
    .then((res)=>{
      console.log(res.data.total)
      setCountData(res.data.total)
    })
    .catch((err)=>{
      console.log(err)
    })
  }

  return (
    <>
    {noData && <div className={isDark ? 'bg-gray-900 text-white h-[92vh]':'bg-white' }>
      <h2 className='font-bold text-xl flex items-center justify-center h-[40vh]'>Create a Note for helping to learn and revision all think to this?</h2>
      <div>
      <h2 onClick={handleNote} className='bg-blue-700 border-2 border-black w-[5%] flex justify-center items-center rounded-full py-1 text-white absolute bottom-4 cursor-pointer right-4'><IoIosAdd className='text-5xl' /></h2>
    </div>
    </div>}
    {!noData && <div className={isDark ? 'bg-gray-900 h-[92vh]':'bg-white' }>
      <div className={isDark?'border flex flex-col justify-center absolute right-2 top-20 h-[80px] p-2 rounded-lg text-white bg-gray-800 border-gray-700':'border flex flex-col justify-center p-2 absolute right-2 top-20 rounded-lg shadow-lg h-[80px]'}>
        <h2 className='font-semibold text-md'>Total Notes</h2>
        <p className='mx-2'>{countData}</p>
      </div>
    <div className='grid md:grid-cols-3 sm:grid-cols-2 py-6 gap-4 w-[80%] mx-auto'>
    {Note.map((data)=><div key={data._id} className={isDark?'border cursor-pointer h-[160px] p-4 rounded-lg text-white bg-gray-800 border-gray-700':'border p-4 cursor-pointer rounded-lg shadow-lg h-[160px]'}>
      <div  onClick={()=>{handleDetail(data._id)}}>
      <div className='flex items-center justify-between'>
      <h2 className='font-semibold text-lg mb-1'>{data.title.slice(0,20)}...</h2>
      <VscPinned className='text-2xl cursor-pointer hover:text-blue-600 hover:bg-gray-200 hover:rounded-full p-1' onClick={()=>{pinNote(data._id)}} />
      </div>
      <p className='text-sm h-[40%]'>{data.content.slice(0,87)}...</p>
      </div>
      <div className='flex justify-between items-center mt-3'>
        <p className={isDark? 'text-xs text-gray-400':'text-xs'}>
          {new Date(data.timestamp).toLocaleString().slice(0,9)}
          </p>
        <div className='flex gap-3 '>
          <button className={isDark ?'hover:bg-yellow-500 bg-yellow-400 px-4 py-1 text-sm rounded-md border-none':'border hover:bg-yellow-500 bg-yellow-400 px-4 py-1 text-sm rounded-md'} onClick={()=>{handleUpdate(data._id)}}>Edit</button>
          <button className={isDark? 'hover:bg-red-600 bg-red-500 px-4 py-1 text-sm rounded-md border-none':'border hover:bg-red-600 bg-red-500 px-4 py-1 text-sm rounded-md'} onClick={()=>{handleDelete(data._id)}}>Delete</button>
        </div>
      </div>
    </div>)}
    </div>
    <div>
      <h2 onClick={handleNote} className='bg-blue-700 border-2 border-black w-[5%] flex justify-center items-center rounded-full py-1 text-white absolute bottom-4 cursor-pointer right-4'><IoIosAdd className='text-5xl' /></h2>
    </div>
    </div>}
    </>
  )
}

export default Home
