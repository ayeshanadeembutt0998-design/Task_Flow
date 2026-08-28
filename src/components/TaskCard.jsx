import React from 'react'
import { Tag, Calendar, Check, X } from 'lucide-react'

const TaskCard = ({ task, setTasks, isDark }) => {

    const statusStyles = {
        new: {
            darkBadge: 'bg-blue-900/50 text-blue-400 border-blue-800',
            lightBadge: 'bg-blue-100 text-blue-700 border-blue-700',
            border: 'border-blue-900 '
        },
        active: {
            darkBadge: 'bg-yellow-900/50 text-yellow-400 border-yellow-800',
            lightBadge: 'bg-yellow-100 text-yellow-700 border-yellow-700',
            border: 'border-yellow-900'
        },
        completed: {
            darkBadge: 'bg-green-900/50 text-green-400 border-green-800',
            lightBadge: 'bg-green-100 text-green-700 border-green-700',
            border: 'border-green-900'
        },
        failed: {
            darkBadge: 'bg-red-900/50 text-red-400 border-red-800',
            lightBadge: 'bg-red-100 text-red-700 border-red-700',
            border: 'border-red-900'
        }
    }

    const currentStyle = statusStyles[task.status] || statusStyles.new;

    const handleAcceptTask = () => {
        setTasks((previousTasks) =>
            previousTasks.map((item) =>
                item.id === task.id ? { ...item, status: "active" } : item)
        );
    };

    const handleFailTask = () => {
        setTasks((previousTasks) =>
            previousTasks.map((item) => item.id === task.id ? { ...item, status: "failed" } : item)
        );
    };


    const handleCompleteTask = () => {
        setTasks((previousTasks) =>
            previousTasks.map((item) => item.id === task.id ? { ...item, status: "completed" } : item)
        );
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    };

    return (

        <div className={`min-w-95 rounded-xl border px-6 py-3 transition-colors duration-300 
        ${currentStyle.border} ${isDark ? 'bg-[#0d141b]' : 'bg-white'}`} >

            {/* Top */}
            <div className='flex items-start justify-between gap-2'>

                {/* Status */}
                <span className={`rounded-md border px-3 py-1 mt-2 text-sm font-medium capitalize 
                ${isDark ? currentStyle.darkBadge : currentStyle.lightBadge}`} >
                    {task.status}
                </span>

                {/* Assigned Date */}
                <span className={`text-sm mt-2 ${isDark ? 'text-gray-300' : 'text-gray-500'}`} >
                    {formatDate(task.assignedDate)}
                </span>

            </div>


            {/* Title */}
            <h3 className={`mt-4 text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} >
                {task.title}
            </h3>


            {/* Description */}
            <p className={`mt-2 h-14 text-base leading-7 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {task.description}
            </p>


            {/* Divider */}
            <div className='mt-5 mb-3 border-t border-gray-800'></div>


            {/* Category */}
            <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>

                <Tag size={20} />

                <span>Category</span>

                <span className={`ml-2 rounded-md px-3 py-1 ${isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'}`} >
                    {task.category}
                </span>

            </div>


            {/* Due Date */}
            <div className={`mt-3 flex items-center gap-3 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>

                <Calendar size={20} />

                <span>Due Date</span>

                <span className={`ml-3 font-medium ${isDark ? 'text-white' : 'text-gray-900'}`} >
                    {formatDate(task.dueDate)}
                </span>

            </div>


            {/* Actions / Completed message */}

            {task.status === "new" && (
                <div className='mt-7 flex gap-4'>

                    <button onClick={handleAcceptTask} type='button' className='flex-1 rounded-lg bg-green-600 py-2 font-semibold text-white transition hover:bg-green-700'>
                        Accept Task
                    </button>

                    <button onClick={handleFailTask} type='button' className={`flex-1 rounded-lg border py-2 font-semibold transition ${isDark ? 'border-gray-600 text-white hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}>
                        Mark as Failed
                    </button>

                </div>
            )}


            {task.status === "active" && (
                <div className='flex gap-4 mt-7'>

                    <button onClick={handleCompleteTask} type='button' className='flex-1 rounded-lg bg-green-600 py-2 font-semibold text-white transition hover:bg-green-700'>
                        Mark as Completed
                    </button>

                    <button onClick={handleFailTask} type='button' className={`flex-1 rounded-lg border py-2 font-semibold transition ${isDark ? 'border-gray-600 text-white hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}>
                        Mark as Failed
                    </button>

                </div>
            )}


            {task.status === "completed" && (
                <div className='flex items-center justify-center gap-2 py-2 text-green-500 mt-7'>

                    <Check size={22} />

                    <span className='font-medium'>
                        Completed
                    </span>

                </div>
            )}


            {task.status === "failed" && (
                <div className='flex items-center justify-center gap-2 py-2 text-red-500 mt-7'>

                    <X size={22} />

                    <span className='font-medium'>
                        Failed
                    </span>

                </div>
            )}

        </div>
    )
}

export default TaskCard