import React from 'react'

const Button = ({color, title='Create', handlefunc}) => {
  return (
    <div>
        <div onClick={handlefunc} className='btn'><button style={{backgroundColor: color}}>{title}</button></div>
    </div>
  )
}

export default Button