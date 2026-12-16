import React from 'react'

const Button = (props) => {
  const { type, color, disabled, onClick, classes, title } = props

  const buttonStyles = disabled
    ? 'bg-gray-400'
    : color === 'primary'
    ? 'bg-blue-600 hover:bg-blue-500 focus:border-blue-700 focus:shadow-outline-blue active:bg-blue-700'
    : color === 'secondary'
    ? 'bg-gray-600 hover:bg-gray-500 focus:border-gray-700 focus:shadow-outline-gray active:bg-gray-700'
    : color === 'warning'
    ? 'bg-red-600 hover:bg-red-500 focus:border-red-700 focus:shadow-outline-red active:bg-red-700'
    : color === 'yellow'
    ? 'bg-yellow-500 hover:bg-yellow-400 focus:border-yellow-600 focus:shadow-outline-yellow active:bg-yellow-600'
    : 'bg-blue-600 hover:bg-blue-500 focus:border-blue-700 focus:shadow-outline-blue active:bg-blue-700'

  return (
    <span title={disabled ? title : undefined}>
      <button
        type={type || 'button'}
        className={`inline-flex items-center rounded-md border border-transparent px-4 py-2 text-sm font-medium leading-5 text-white transition duration-150 ease-in-out focus:outline-none ${buttonStyles} ${
          classes || ''
        }`}
        onClick={onClick}
        disabled={disabled ? disabled : false}
        title={disabled ? undefined : title}
      >
        {props.children}
      </button>
    </span>
  )
}

export default Button
