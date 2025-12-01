import React from 'react';
import { FaMoon } from 'react-icons/fa';


export default function Navbar() {
  return (
   
    <div className='bg-gray-100 text-gray-900 border-b border-gray-300  p-4 justify-between flex items-center'>
      <h1>Dashboard</h1>
      <button className='text-2xl text-dark'>
        <FaMoon/>
        </button>
    </div>
  );
}