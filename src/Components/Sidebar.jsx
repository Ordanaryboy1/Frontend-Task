import React from 'react';
import { FaBook, FaCog, FaTachometerAlt, FaUser, FaUserFriends,  } from 'react-icons/fa';
import { IoLogoAppleAr } from "react-icons/io5";
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className='bg-gray-100 text-gray-900 h-screen px-4 fixed top-0 left-0 w-16  md:w-64 border-r border-gray-300'>
      <div className="flex items-center justify-start mt-2 space-x-4">
  <IoLogoAppleAr className="text-4xl" /> 
  <h1 className="text-3xl font-bold  md:block italic">Task Shop</h1>
</div>


      <ul className='flex flex-col mt-5 text-xl'>

        <li>
          <Link to="/dashboard" className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white'>
            <FaTachometerAlt />
            <span className='hidden md:inline'>Dashboard</span>
          </Link>
        </li>

    
        <li>
          <Link to="/Roles" className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white'>
            <FaBook />
            <span className='hidden md:inline'>Roles</span>
          </Link>
        </li>

        <li>
          <Link to="/users" className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white'>
            <FaUser />
            <span className='hidden md:inline'> Users</span>
          </Link>
        </li>

        <li>
          <Link to="/emp" className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white'>
            <FaUserFriends />
            <span className='hidden md:inline'>Employees</span>
          </Link>
        </li>

        <li>
          <Link to="/settings" className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white'>
            <FaCog />
            <span className='hidden md:inline'>Settings</span>
          </Link>
        </li>

      </ul>
    </div>
  );
}
