import React from 'react'
import Header from '../Header'
import { Outlet } from 'react-router-dom'
import { Footer } from 'antd/es/layout/layout'

const MainLayout = () => {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default MainLayout