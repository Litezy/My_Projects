import React, { useState } from 'react'




const GameBoard = ({onSelect, board}) => {
    // const [gameboard, setGameBoard] = useState(initialGameBoard)

  
   // or we destrusture the objects
//    for (turn of gameTurns){ 
//    const {square,player} = turn
//    const {row,col} = square
//    gameboard[row][col] = player
//    }
    // const handleGameBoard = (rowindex,colindex) =>{
    // setGameBoard((prevGameBoard) =>{
    //     const updatedBoard = [...prevGameBoard]
    //     updatedBoard[rowindex][colindex] = activePlayerSymbol
    //     return updatedBoard;   
    // })
    // onSelect();
    // }
    return (
        
            <ol id='game-board'>
                {board.map((row, rowIndex) => (
                    <li key={rowIndex}>
                        <ol>
                            {row.map((playersymbol, colIndex) => (
                                <li key={colIndex}><button onClick={() =>onSelect(rowIndex, colIndex)} disabled={playersymbol !== null}>{playersymbol}</button></li>
                            ))}
                        </ol>
                    </li>
                ))}
            </ol>
        
    )
}

export default GameBoard