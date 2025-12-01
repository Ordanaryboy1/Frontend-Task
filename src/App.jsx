
import React from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import Dashboard from './Components/Dashboard'
function App() {
  

  return (
    <>
     <div className='grow ml-16 md:ml-64 h-4 lg:h-screen bg-gray-100 text-gray-900'><Navbar/> 
      <Sidebar />
      
     </div>
     <div><Dashboard/></div>

    </>
  )
}

export default App
