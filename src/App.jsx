import React,{useState} from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Info from './pages/Info';
import Images from './pages/Images';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Skin from './pages/Skin';
import Bot from './pages/Bot';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import './App.css';

const App = () => {
 const [user, setUser] = useState(() => {
  const stored = localStorage.getItem('user');
  return stored ? JSON.parse(stored) : null;
});

  
  
  return (
    <>
    
      <Router>
        <Header user={user} setUser={setUser} />
        <hr className='border-2   text-blue-400'/>
        <Routes>
          <Route path='/' element={ <> <Home />, <Info/> , <Images/></>} />
        
      
          <Route path='/about' element={<About />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/skin' element={<Skin />} />
          <Route path='/bot' element={<Bot />} />
          
          
          
          <Route path='/login' element={<Login setUser={setUser} />} />

          <Route path='/register' element={<Register />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
        <hr className='border-2   text-blue-400'/>
        <Footer />  
      </Router>
    </>
  )
}

export default App