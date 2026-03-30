import React from 'react'

const ButtonComponent = ({color, title="Create", handleEvent}) => {
    return (
        <div className="form-button">
            <button onClick={handleEvent} style={{backgroundColor: color}}>{title}</button>
        </div>
    )
}

export default ButtonComponent