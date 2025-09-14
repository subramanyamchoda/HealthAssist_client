import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Droplet,
  Ruler,
  Weight,
  UserCircle
} from 'lucide-react';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    console.log('Raw from localStorage:', storedUser); // DEBUG
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      console.log('Parsed user:', parsed.user); // ✅
      setUser(parsed.user); // ✅ Extract nested user object
    }
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-gray-600">
        Loading user details...
      </div>
    );
  }

  const details = [
    { label: 'Username', value: user.username, icon: <User className="w-5 h-5 text-blue-500" /> },
    { label: 'Email', value: user.email, icon: <Mail className="w-5 h-5 text-red-500" /> },
    { label: 'Phone', value: user.phone, icon: <Phone className="w-5 h-5 text-green-500" /> },
    { label: 'Address', value: user.address, icon: <MapPin className="w-5 h-5 text-purple-500" /> },
    { label: 'Age', value: user.age, icon: <Calendar className="w-5 h-5 text-orange-500" /> },
    { label: 'Gender', value: user.gender, icon: <UserCircle className="w-5 h-5 text-pink-500" /> },
    { label: 'Blood Group', value: user.blood_group, icon: <Droplet className="w-5 h-5 text-red-400" /> },
    { label: 'Height', value: user.height, icon: <Ruler className="w-5 h-5 text-indigo-500" /> },
    { label: 'Weight', value: user.weight, icon: <Weight className="w-5 h-5 text-amber-500" /> },
  ];

  return (
    <div className="py-15  flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-4xl"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-blue-700 tracking-wide">
          User Dashboard
        </h2>
       <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
      {details.map(({ label, value, icon }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex items-center gap-4 bg-gray-100 hover:bg-blue-50 transition-colors rounded-xl px-4 py-3 shadow-sm"
        >
          {icon}
          <div className="flex flex-col text-gray-700">
            <span className="text-sm font-medium">{label}</span>
            <span className="text-base">{value}</span>
          </div>
        </motion.div>
      ))}
    </div>

      </motion.div>
    </div>
  );
};

export default Dashboard;
