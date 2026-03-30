import React from 'react'

const Log = ({turns}) => {
  return (
    <ol id='log'>
   {turns.map((turn,index)=> (
    <li key={index}>{turn.player} selected {turn.Square.row},{turn.Square.col} </li>
   ))}
    </ol>
  )
}

export default Log