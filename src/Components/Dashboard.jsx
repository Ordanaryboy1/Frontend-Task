import React from 'react';
import Card from './Card';
import { FaBook, FaCog, FaUser, FaUserFriends } from 'react-icons/fa';
import {dataline, dataBar} from './ChartData'
import { Line, Bar } from 'react-chartjs-2'


import { Chart as ChartJS, LineElement, BarElement, CategoryScale, LinearScale, PointElement } from 'chart.js';
ChartJS.register(LineElement, BarElement, CategoryScale, LinearScale, PointElement)
const Dashboard = () => {
  return (
    <div className='grow p-8'>
      <h2 className='text-2xl mb-4'>Dashboard</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 '>
        <Card icon={<FaUser />} title="Users" value="100" />
        <Card icon={<FaUserFriends />} title="Employees" value="80" />
        <Card icon={<FaBook />} title="Roles" value="20" />
        <Card icon={<FaCog />} title="Settings" value="100" />
      </div>


      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        <div className='bg-white p-4 rounded-lg shadow-md'>
          <h3 className='text-lg font-semibold mb-4'>Registration Data</h3>
          <Line data={dataline} />
        </div>
        <div className='bg-white p-4 rounded-lg shadow-md'>
          <h3 className='text-lg font-semibold mb-4'> Data</h3>
          <Bar data={dataBar} />
        </div>
      </div>

    </div>

  );
}

export default Dashboard;
