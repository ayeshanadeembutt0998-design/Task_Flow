import React from 'react'
import { Moon, Sun,  LogOut } from 'lucide-react';

const EmployeeHeader = ({ currentUser, onLogout, isDark, onThemeToggle }) => {
  return (
    <header className='flex items-start justify-between'>

      {/* left side */}
      <div>
        <h1 className='text-2xl font-bold'>Hello, {currentUser.name} 👋</h1>
        <p
          className={`mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
        >Here's your task overview for today.</p>
      </div>

      {/* right side */}
      <div className='flex items-center gap-5'>

        <button
          onClick={onThemeToggle}
          className={`flex h-10 w-12 items-center justify-center rounded-lg border transition duration-300 cursor-pointer ${isDark
            ? 'border-gray-700 text-gray-200 hover:bg-gray-800'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
            }`}
        >
          {isDark ? (<Moon size={24} strokeWidth={2} />) : (<Sun size={24} strokeWidth={2} />)}
        </button>

        <button onClick={onLogout} className='flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2 text-lg font-semibold text-white transition duration-300 hover:bg-red-700 cursor-pointer'>
          <LogOut size={24} strokeWidth={2} />Log out
        </button>
      </div>
    </header>
  )
}

export default EmployeeHeader
