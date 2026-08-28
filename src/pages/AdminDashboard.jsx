import React, { useState } from 'react'
import { ClipboardList, CircleCheck, Clock, CircleX } from "lucide-react"
import AdminHeader from '../components/AdminHeader'
import CreateTask from '../components/CreateTask'
import StatCard from '../components/StatCard'
import EmployeeTaskOverview from '../components/EmployeeTaskOverview'



const AdminDashboard = ({ tasks, setTasks, onLogout, isDark, onThemeToggle }) => {


  const newTasks = tasks.filter((task) => task.status === "new").length;

  const activeTasks = tasks.filter((task) => task.status === "active").length;

  const completedTasks = tasks.filter((task) => task.status === "completed").length;

  const failedTasks = tasks.filter((task) => task.status === "failed").length;


  return (
    <div className={`min-h-screen py-3 px-6 transition-colors duration-300 ${isDark
          ? 'bg-[#05070a] text-white' : 'bg-[#f7f5ef] text-gray-900' }`}>

      {/* Header */}
      <AdminHeader onLogout={onLogout} isDark = {isDark} onThemeToggle = {onThemeToggle} />

      {/* Statistics Cards */}
      <div className='mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>

        <StatCard
          icon={<ClipboardList size={24} />}
          count={newTasks}
          title="New Tasks"
          description="Tasks assigned"
          iconBg="bg-blue-500"
          countColor="text-blue-500"
          isDark={isDark}
        />

        <StatCard
          icon={<Clock size={24} />}
          count={activeTasks}
          title="Active Tasks"
          description="Tasks in progress"
          iconBg="bg-yellow-500"
          countColor="text-yellow-500"
          isDark={isDark}
        />

        <StatCard
          icon={<CircleCheck size={24} />}
          count={completedTasks}
          title="Completed Tasks"
          description="Tasks completed"
          iconBg="bg-green-600"
          countColor="text-green-500"
          isDark={isDark}
        />

        <StatCard
          icon={<CircleX size={24} />}
          count={failedTasks}
          title="Failed Tasks"
          description="Tasks failed"
          iconBg="bg-red-600"
          countColor="text-red-500"
          isDark={isDark}
        />

      </div>

      <div className='mt-3 grid grid-cols-1 gap-5 lg:grid-cols-6'>
        
        {/* Create New Task */}
        <div className='lg:col-span-2'>
          <CreateTask setTasks={setTasks} isDark={isDark}/>
        </div>

        {/* Employee Task Overview */}
        <div className='lg:col-span-4'>
          <EmployeeTaskOverview tasks={tasks} isDark={isDark} />
        </div>

      </div>

    </div>
  )
}

export default AdminDashboard
