import React from 'react'
import Direct from './welcome/direct'
import Login from './login/login'
import SideBar from './category/categry'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layout'
import Campaign from './compaign/campaign'
import Dishboard from './dishboard/dishbord'


const App = () => {
  return (
    
      <BrowserRouter>
       
        <Layout>
        <Routes>
        <Route path="/" element={<Direct/>}/>
        <Route path="/signIn" element={<Login/>}/>
        <Route path="/comp" element={<Campaign/>}/>
        <Route path="/dish" element={<Dishboard/>}/>
        
        </Routes>
     
        </Layout>
        
      
      </BrowserRouter>
     
 
  )
}

export default App
