import React from 'react'

const badgeColors = {
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700',
  error: 'bg-red-100 text-red-700',
  info: 'bg-blue-100 text-blue-700',
  disabled: 'bg-gray-100 text-gray-700',
}

const Badge = ({ type, size, children }) => {
  const color = badgeColors[type] || badgeColors.disabled
  const sizeClasses =
    size === 'lg'
      ? 'px-1 text-sm font-semibold'
      : 'px-3 py-1 text-xs font-medium'

  return (
    <p className={`mr-2 inline-flex rounded ${sizeClasses} ${color}`}>
      {children}
    </p>
  )
}

export default Badge
