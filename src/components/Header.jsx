import React from 'react'
import { Link ,useNavigate} from 'react-router-dom'

const Header = ({user,setUser}) => {
  const navigate = useNavigate();
  return (
    <>
        <header className="text-gray-600 body-font">
  <div className="container max-w-7xl mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a className="flex title-font font-medium items-center text-blue-700 mb-4 md:mb-0">
      <img src="health.png" className='w-10 h-10 rounded-2xl' alt="images" />
      <span className="ml-3 text-2xl font-bold">Health Assist</span>
    </a>
        <nav className="md:ml-auto flex flex-wrap items-center text-xl justify-center text-black">
  <Link to="/" className="mr-5 hover:text-gray-900">Home</Link>
  <Link to="/about" className="mr-5 hover:text-gray-900">About</Link>
  <Link to="/contact" className="mr-5 hover:text-gray-900">Contact</Link>

  {user ? (
    <>
      <Link to="/bot" className="mr-5 hover:text-gray-900">Bot</Link>
      <Link to="/skin" className="mr-5 hover:text-gray-900">Skin</Link>
      <Link to="/dashboard" className="mr-5 hover:text-gray-900">Dashboard</Link>
      <button
        onClick={() => {
          setUser(null);
          localStorage.removeItem('user');
           navigate('/login');
        }}
        className="mr-5 hover:text-gray-900"
      >
        Logout
      </button>
    </>
  ) : (
    <Link to="/login" className="mr-5 hover:text-gray-900">Login</Link>
  )}
  
</nav>


    
  </div>
</header>
    </>
  )
}

export default Header