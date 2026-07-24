import Die from "./Die"
import { useState } from "react"
export default function App(){
  function allNewDice() {
    return new Array (10)
    .fill(0)
    .map(() => ({
      value:Math.ceil(Math.random()*6),
      isHeld: false,
      id:crypto.randomUUID()
    }))
  }
  const [dice,setDice] = useState(() =>allNewDice()) 

  const gameWon = dice.every(die => die.isHeld)&& 
     dice.every(die =>die.value===dice[0].value)

  function rollDice(){
    setDice(oldDice =>oldDice.map(die => 
      die.isHeld ?
        die:
        {...die, value: Math.ceil(Math.random()*6) }
    ))
  }
  function newGame(){
    setDice(allNewDice())
    
  }
  function hold(id){
    setDice(oldDice => oldDice.map(die =>
        die.id === id ?
        {...die,isHeld: !die.isHeld} :
        die
      ))
  }
  const diceElements = dice.map(dieObj => <Die 
            key={dieObj.id} 
            value={dieObj.value} 
            isHeld={dieObj.isHeld} 
            hold={() =>  hold(dieObj.id)}
         />)
  return (
    <main> 
      <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
       <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button onClick={gameWon ?newGame:rollDice} className="roll-btn">{gameWon ? "New Game" : "Roll"}</button>
    </main>
  )
}