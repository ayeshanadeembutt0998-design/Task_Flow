import React, { useState } from 'react'
import users from '../data/users';
import { SquarePlus } from 'lucide-react'

const CreateTask = ({ setTasks, isDark }) => {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [category, setCategory] = useState('');


    const handleCreateTask = () => {

        if (!title.trim() || !description.trim() || !dueDate.trim() || !assignedTo.trim() || !category.trim()) {
            alert("Please fill all fields.");
            return;
        }

        const newTask = {
            id: Date.now(),
            title,
            description,
            dueDate,
            assignedTo,
            category,
            status: "new",
            assignedDate: new Date().toISOString().split("T")[0]
        };

        setTasks((previousTasks) => [...previousTasks, newTask]);

        setTitle('');
        setDescription('');
        setDueDate('');
        setAssignedTo('');
        setCategory('');


    }

    return (
        <div className={`rounded-xl border px-6 py-3 transition-colors duration-300 
                ${isDark ? 'border-gray-800 bg-[#0d141b]' : 'border-gray-200 bg-white'}`} >

            {/* Section Headeing */}
            <div className='mb-4 flex items-center gap-3'>

                <div className='flex items-center justify-center h-9 w-9 bg-blue-500 text-white font-semibold rounded-lg shrink-0'>
                    <SquarePlus size={22} />
                </div>

                <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} >
                    Create New Task
                </h2>

            </div>

            {/* Task Title */}
            <div>

                <label className={`mb-1 block text-base font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    Task Title
                </label>
                <input type='text' placeholder='Enter text title' value={title} onChange={(e) =>
                    setTitle(e.target.value)} className={`w-full rounded-lg border px-3 py-1 outline-none transition-colors                                                                               ${isDark ? 'border-gray-800 bg-[#05070a] text-white placeholder:text-gray-500'
                        : 'border-gray-300 bg-gray-50 text-gray-900 placeholder:text-gray-400'} focus:border-blue-500`} />
            </div>

            {/* Task description */}
            <div className='mt-2'>
                <label
                    className={`mb-1 block text-base font-medium ${isDark ? 'text-white' : 'text-gray-800'
                        }`}>
                    Description
                </label>
                <textarea rows='2' placeholder='Enter task description...' value={description} onChange={(e) => setDescription(e.target.value)} className={`w-full rounded-lg border px-3 py-1 outline-none transition-colors ${isDark
                    ? 'border-gray-800 bg-[#05070a] text-white placeholder:text-gray-500'
                    : 'border-gray-300 bg-gray-50 text-gray-900 placeholder:text-gray-400'
                    } focus:border-blue-500`}>
                </textarea>
            </div>

            {/* Date and Assign to */}
            <div className='mt-2 grid grid-cols-1 gap-5 sm:grid-cols-2'>

                {/* Date */}
                <div>
                    <label
                        className={`mb-1 block text-base font-medium ${isDark ? 'text-white' : 'text-gray-800'
                            }`} >
                        Due Date
                    </label>
                    <input type='date' value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={`w-full rounded-lg border px-3 py-2 outline-none transition-colors ${isDark
                        ? 'border-gray-800 bg-[#05070a] text-white scheme-dark'
                        : 'border-gray-300 bg-gray-50 text-gray-900'}
                         focus:border-blue-500`} />
                </div>

                {/* Assign to */}
                <div>
                    <label
                        className={`mb-1 block text-base font-medium ${isDark ? 'text-white' : 'text-gray-800'
                            }`} >
                        Assign To
                    </label>
                    <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className={`w-full rounded-lg border px-3 py-1 outline-none transition-colors ${isDark
                        ? 'border-gray-800 bg-[#05070a] text-white'
                        : 'border-gray-300 bg-gray-50 text-gray-900'
                        } focus:border-blue-500`} defaultValue=''>

                        <option value='' disabled>Select Employee</option>

                        {users.filter((user) => user.role === "employee").map((user) => 
                        ( <option key={user.id} value={user.id}>{user.name}</option> ))}

                    </select>

                </div>

            </div>

            {/* Category */}
            <div className="mt-2">
                <label
                    className={`mb-1 block text-base font-medium ${isDark ? 'text-white' : 'text-gray-800'
                        }`} >
                    Category
                </label>

                <select
                    value={category} onChange={(e) => setCategory(e.target.value)}
                    className={`w-full rounded-lg border px-3 py-1 outline-none transition-colors ${isDark
                        ? 'border-gray-800 bg-[#05070a] text-white'
                        : 'border-gray-300 bg-gray-50 text-gray-900'
                        } focus:border-blue-500`}
                >
                    <option value="" disabled>
                        Select category
                    </option>

                    <option value="development">Development</option>
                    <option value="design">Design</option>
                    <option value="testing">Testing</option>
                    <option value="documentation">Documentation</option>
                </select>
            </div>

            {/* Create Task Button */}
            <button type="button" onClick={handleCreateTask} className="mt-3 w-full rounded-lg bg-green-600 py-2 text-base font-semibold text-white transition hover:bg-green-700 active:scale-[0.98] cursor-pointer" >
                Create Task
            </button>

        </div>


    )
}

export default CreateTask
