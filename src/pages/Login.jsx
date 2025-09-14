import React, { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, ShieldCheck, UserRound } from "lucide-react"; 
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
const Login = ({setUser}) => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin =async (e) => {
    e.preventDefault();
    
    const response= await axios.post('https://healthassist-yyv9.onrender.com/user/login/',{username, password},{
      headers: {'Content-Type': 'application/json'} });
      console.log(response.data);
      
      // localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
       setUser(response.data);
      navigate('/dashboard');
     
      
  }
  
  return (
    <div className="relative  bg-gradient-to-tr from-blue-50 via-white to-blue-100 flex items-center justify-center px-6 py-16 overflow-hidden">
      {/* Animated Blobs Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2, scale: 1.2 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
        className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-blue-200 rounded-full filter blur-3xl z-0"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15, scale: 1.1 }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
        className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-200 rounded-full filter blur-3xl z-0"
      />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-6xl bg-white shadow-2xl rounded-3xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
      >
        {/* Left Info Side */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-500 text-white p-10 flex flex-col justify-center items-center relative">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute top-8 right-8 bg-white bg-opacity-20 p-3 rounded-full"
          >
            <ShieldCheck className="w-8 h-8 text-white" />
          </motion.div>

          <ShieldCheck className="w-20 h-20 mb-6" />
          <h2 className="text-3xl font-bold mb-3 text-center">Welcome Back!</h2>
          <p className="text-center text-lg leading-relaxed max-w-sm">
            Securely access your health dashboard, chat with the AI doctor, and get instant skin predictions on HealthAssist.
          </p>
        </div>

        {/* Right Login Form */}
        <div className="p-10 md:p-12 bg-white">
          {/* 👤 User Icon */}
          <div className="flex justify-center mb-4">
            <UserRound className="w-12 h-12 text-blue-600" />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-blue-700 text-center mb-8"
          >
            Login to HealthAssist
          </motion.h2>

          <form className="space-y-6" onSubmit={handleLogin}>
            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="Username"
              />
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e)=>{setPassword(e.target.value)}}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="••••••••"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold transition hover:bg-blue-700 flex items-center justify-center gap-2 mt-2"
            >
              <LogIn className="w-5 h-5" /> Login
            </motion.button>

            {/* Divider */}
            <div className="text-center text-gray-500 text-sm">or</div>

            {/* Register CTA */}
            <div className="text-center text-sm text-gray-600">
              Don’t have an account?{" "}
              <Link to="/register" className="text-blue-600 hover:underline font-medium">
                Register
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
