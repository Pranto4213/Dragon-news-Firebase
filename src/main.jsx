import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './component/Home/Home.jsx'
import Root from './layout/Root.jsx'

import CategoryNews from './component/CategoryNews/CategoryNews.jsx'
import AuthLayoet from './component/AuthLayput/AuthLayoet.jsx'
import Login from './component/authentication/Login.jsx'
import Resister from './component/authentication/Resister.jsx'
import AuthProvider from './component/Provider/AuthProvider.jsx'


const router = createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[{
      index:true, Component:Home
    },
    {
      path:'/category/:id',
      Component:CategoryNews,
      loader: ()=>{return fetch('/news.json')}
    },

  ]
  },
    {
      path: '/auth',
      Component:AuthLayoet,
      children:[{
        path:'/auth/login',
        Component:Login
      },
     {
        path:'/auth/register',
        Component:Resister
      },
    
    ]
    }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
