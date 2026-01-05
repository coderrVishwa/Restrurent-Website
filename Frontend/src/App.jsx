import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import NotFound from './pages/NotFound'
import Home from './pages/Home'
import Success from './pages/Success'
import './App.css'

const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path="" element={<Home/>}/>
        <Route path="/success" element={<Success/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      </Router> 
      </>
  )
}

export default App