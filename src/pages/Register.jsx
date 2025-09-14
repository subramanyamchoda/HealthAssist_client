import React, { useState } from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
const [form, setForm] = useState({
  username: '',
  email: '',
  password: '',
  phone: '',             
  address: '',
  age: '',
  gender: '',
  blood_group: '',       
  height: '',
  weight: ''
});

  const navigate= useNavigate();
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const Submit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('https://healthassist-yyv9.onrender.com/user/register/', form,{
      
        headers: {
          'Content-Type': 'application/json'} });
      setMessage('Registration successful!');
      console.log(response.data);
      navigate('/login');
      
    } catch (error) {
      setMessage('Registration failed: ' + (error.response?.data?.error || 'Unknown error'));
      console.error(error);
    }
  };


  return (
    <div className="flex items-center justify-center px-3 py-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2"
      >
        {/* Left Side */}
        <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 p-8">
          <User className="w-75 h-75 text-blue-600 mb-2" />
          <div className="text-center">
            <h3 className="text-3xl font-semibold text-blue-700 mb-3">User Registration</h3>
            <h3 className="text-2xl font-semibold text-blue-700">AI Health Assistant</h3>
            <p className="text-gray-600 mt-2 text-lg max-w-xs">
              Use this platform to chat with our AI bot and get help identifying potential skin
              diseases through image analysis and health profiling.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 sm:p-10">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-5">
            Create Your Health Profile
          </h2>

          <form onSubmit={Submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Username */}
            <div>
              <label className="text-sm font-medium text-gray-700">Username</label>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                type="text"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="john_doe"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="example@mail.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="text-sm font-medium text-gray-700">Phone</label>
              <input
               name="phone"  // was mobile
              value={form.phone}
                onChange={handleChange}
                type="tel"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="+91 9876543210"
              />
            </div>

            {/* Address */}
            <div>
              <label className="text-sm font-medium text-gray-700">Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                type="text"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="Street, City"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="text-sm font-medium text-gray-700">Weight (kg)</label>
              <input
                name="weight"
                value={form.weight}
                onChange={handleChange}
                type="number"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="65"
              />
            </div>

            {/* Age */}
            <div>
              <label className="text-sm font-medium text-gray-700">Age</label>
              <input
                name="age"
                value={form.age}
                onChange={handleChange}
                type="number"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="25"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="text-sm font-medium text-gray-700">Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Blood Group */}
            <div>
              <label className="text-sm font-medium text-gray-700">Blood Group</label>
              <select
                  name="blood_group"  // was bloodgroup
                   value={form.blood_group}

                onChange={handleChange}
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>

            {/* Height */}
            <div>
              <label className="text-sm font-medium text-gray-700">Height (cm)</label>
              <input
                name="height"
                value={form.height}
                onChange={handleChange}
                type="number"
                required
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none"
                placeholder="170"
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 mt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold transition hover:bg-blue-700"
              >
                Register
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
