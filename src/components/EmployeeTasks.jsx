import React, { useState } from 'react'
import { Search } from 'lucide-react'
import TaskCard from './TaskCard'

const EmployeeTasks = ({ tasks, setTasks, isDark }) => {

  const [statusFilter, setStatusFilter] = useState("all");

  const [searchTerm, setSearchTerm] = useState("")


  const filteredTasks = tasks.filter((task) => {

   const matchesStatus = statusFilter === "all" || task.status === statusFilter;

    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || task.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className={`mt-5 rounded-xl border px-5 py-4 transition-colors duration-300 
      ${isDark ? 'border-gray-800 bg-[#0d141b]' : 'border-gray-200 bg-white'}`} >

      {/* Heading */}
      <div className='mb-4 flex items-center justify-between'>

        <h2
          className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} >
          My Tasks
        </h2>

        {/* Search and Filter */}
        <div className='flex items-center gap-3'>

          {/* Search */}
          <div className={`flex items-center gap-2 rounded-lg border px-3 py-2 
              ${isDark ? 'border-gray-700 bg-[#05070a]' : 'border-gray-300 bg-gray-50'}`} >
            <Search size={18} className='text-gray-400' />

            <input type='text' placeholder='Search tasks...' value={searchTerm} onChange={(e) =>
              setSearchTerm(e.target.value)}
              className={`w-40 bg-transparent text-sm outline-none 
                ${isDark ? 'text-white placeholder:text-gray-500' : 'text-gray-900 placeholder:text-gray-400' }`} />

          </div>

          {/* Status Filter */}
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-sm outline-none 
              ${isDark ? 'border-gray-700 bg-[#05070a] text-white' : 'border-gray-300 bg-gray-50 text-gray-900' }`} >
            <option value='all'>All Status</option>
            <option value='new'>New</option>
            <option value='active'>Active</option>
            <option value='completed'>Completed</option>
            <option value='failed'>Failed</option>
          </select>

        </div>

      </div>

      {/* Task Cards */}
      <div className='flex gap-5 overflow-x-auto pb-3'>

        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            setTasks={setTasks}
            isDark={isDark}
          />
        ))}

      </div>

    </div>
  )
}

export default EmployeeTasks