import { Users } from 'lucide-react'
import users from '../data/users';
import EmployeeTaskRow from './EmployeeTaskRow'
import React from 'react'


const EmployeeTaskOverview = ({ tasks, isDark }) => {

    const employees = users.filter((user) => user.role === "employee");
    return (
        <div className={`rounded-xl border px-5 py-4.5 transition-colors duration-300 
            ${isDark ? 'border-gray-800 bg-[#0d141b]' : 'border-gray-200 bg-white'}`} >

            {/* Heading */}
            <div className='mb-4 flex items-center gap-3'>

                <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/20 text-blue-500'>
                    <Users size={24} />
                </div>

                <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} >
                    Employee Tasks Overview
                </h2>

            </div>


            {/* Table Header */}
            <div className={`grid grid-cols-5 rounded-lg px-4 py-3 text-sm font-semibold 
            ${isDark ? 'bg-indigo-950 text-white' : 'bg-indigo-100 text-indigo-950'}`} >

                <div>Employee Name</div>

                <div className='text-center'>New Tasks</div>

                <div className='text-center'>Active Tasks</div>

                <div className='text-center'>Completed Tasks</div>

                <div className='text-center'>Failed Tasks</div>

            </div>


            <div className='max-h-77 overflow-y-auto'>
                {employees.map((employee) => {

                    const employeeTasks = tasks.filter(
                        (task) => task.assignedTo === String(employee.id)
                    );

                    const newTasks = employeeTasks.filter((task) => task.status === "new").length;

                    const activeTasks = employeeTasks.filter((task) => task.status === "active").length;

                    const completedTasks = employeeTasks.filter((task) => task.status === "completed").length;

                    const failedTasks = employeeTasks.filter((task) => task.status === "failed").length;

                    return (
                        <EmployeeTaskRow
                            key={employee.id}
                            name={employee.name}
                            profileImage={employee.profileImage}
                            newTasks={newTasks}
                            activeTasks={activeTasks}
                            completedTasks={completedTasks}
                            failedTasks={failedTasks}
                            isDark={isDark}
                        />
                    );
                })}
            </div>

        </div>
    );
};

export default EmployeeTaskOverview
