import React, {useState} from 'react'

const Player = ({ initialName, symbol , isActive}) => {
    
    const [isEditing, setIsEditing] = useState(false) 
    const [player , setPlayer] = useState(initialName)

    const  handleEdit = () =>{
        setIsEditing((prev) => !prev)
    }
    const handleChange =(event) =>{
        setPlayer(event.target.value)
    }
    
    return (
        <li className={isActive ? 'active' : null}>
            <span className='player'>
                {!isEditing ? <span className="player-name">{player}</span> :
                <input type="text"   value={player} onChange={handleChange}  /> }
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEdit}>{isEditing ? 'Save': 'Edit'}</button>
        </li>
        
    )
}

export default Player