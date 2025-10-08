import React, { useState } from 'react'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './pages/Home'
import MainNav from './component/MainNav'
import AddNotes from './pages/AddNotes'
import UpdateNote from './pages/UpdateNote'
import Detail from './pages/Detail'

const App = () => {
  const [isDark, setIsDark] = useState(false)

  const handleDark = ()=>{
    setIsDark(!isDark)
  }

  const router = createBrowserRouter([
    {path:'/',element: <MainNav handleDark={handleDark} isDark={isDark} setIsDark={setIsDark}/>,children:[
      {path:'/',element:<Home isDark={isDark}/>},
      {path:'/add-note',element:<AddNotes isDark={isDark}/>},
      {path:'/detail/:id',element:<Detail isDark={isDark}/>},
      {path:'/update-note/:id',element:<UpdateNote isDark={isDark}/>}
    ]},
  ])
  return (
    <>
    <RouterProvider router={router}>
    </RouterProvider>
    </>
  )
}

export default App
