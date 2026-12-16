import React from 'react'

const Alert = ({ children, type }) => {
  const backgroundColor =
    type === 'error'
      ? 'bg-red-50'
      : type === 'warning'
      ? 'bg-yellow-50'
      : type === 'important'
      ? 'bg-blue-50'
      : 'bg-green-50'

  const textColor =
    type === 'error'
      ? 'text-red-700'
      : type === 'warning'
      ? 'text-yellow-700'
      : type === 'important'
      ? 'text-blue-700'
      : 'text-green-700'

  return (
    <div className={`mb-2 rounded-md p-4 ${backgroundColor}`}>
      <div className="flex">
        <div className="ml-3 w-full">
          <div className={`text-sm leading-5 ${textColor}`}>
            <div>{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Alert
