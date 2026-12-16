import React from 'react'

const StandardLayout = (props) => {
  return (
    <div className="bg-white">
      <main>
        <div className="m-2 max-w-7xl sm:mx-auto sm:px-6 lg:px-8">
          {props.children}
        </div>
      </main>
    </div>
  )
}

export default StandardLayout
