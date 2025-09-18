import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Welcome from './Component/Welcome'
import Register from './Component/Register'
import Login from './Component/Login'
import Profile from './Component/Profile'

function App() {
 const router = createBrowserRouter([
  {
    path:"/",
    element:<Welcome/>
  },
  {
    path:'/create',
    element:<Register/>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/profile",
    element:<Profile/>
  }
 ])

  return (
    <>
    <RouterProvider router={router}/>
     
    </>
  )
}

export default App
