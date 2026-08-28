import React from 'react'

const EmployeeTaskRow = ({ name, profileImage, newTasks, activeTasks, completedTasks, failedTasks, isDark }) => {
    return (
        <div className={`grid grid-cols-5 items-center border-b px-4 py-3 text-sm 
            ${isDark ? 'border-gray-800' : 'border-gray-200' }`} >

            {/* Employee */}
            <div className='flex items-center gap-3'>
                <img src={profileImage} alt={name} className='h-9 w-9 rounded-full object-cover' />
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900' }`} >
                    {name}
                </span>
            </div>

            {/* New Tasks */}
            <div className='text-center'>
                <span className='rounded-md bg-blue-900 px-5 py-2 text-white'>{newTasks}</span>
            </div>

            {/* Active Tasks */}
            <div className='text-center'>
                <span className='rounded-md bg-yellow-600 px-5 py-2 text-white'>{activeTasks}</span>
            </div>

            {/* Completed Tasks */}
            <div className='text-center'>
                <span className='rounded-md bg-green-700 px-5 py-2 text-white'>{completedTasks}</span>
            </div>

            {/* Failed Tasks */}
            <div className='text-center'>
                <span className='rounded-md bg-red-700 px-5 py-2 text-white'>{failedTasks}</span>
            </div>

        </div>

    )
}

export default EmployeeTaskRow
