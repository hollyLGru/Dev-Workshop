import React from 'react'

const Card = ({ children, classes }) => {
  return (
    <div
      className={`overflow-wrap my-2 rounded-lg bg-white px-4 py-5 shadow sm:p-6 ${
        classes || ''
      }`}
    >
      {children}
    </div>
  )
}

export default Card
