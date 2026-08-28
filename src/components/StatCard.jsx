import React from 'react'
import { ClipboardList } from 'lucide-react'

const StatCard = ({ icon, count, title, description, iconBg, countColor, isDark }) => {
  return (
    <div className={`flex items-center gap-6 rounded-xl border px-6 py-1 transition-colors duration-300 
        ${isDark ? 'border-gray-800 bg-[#0d141b]' : 'border-gray-200 bg-white' }`} >

      {/* Icon */}
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconBg}`}>
        {icon}
      </div>

      {/* Content */}
      <div>
        <h2 className={`text-2xl font-bold ${countColor}`}>
          {count}
        </h2>
        <p className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900' }`} >
          {title}
        </p>
        <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>
          {description}
        </p>
      </div>

    </div>
  )
}

export default StatCard
