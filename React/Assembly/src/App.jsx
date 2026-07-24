import React from "react"
import clsx from 'clsx';
import {languages} from "./languages"
import {getFarewellText, randomWord} from "./utils"

export default function AssemblyEndgame(){
  // State values
  const [currentWord, setCurrentWord] = React.useState(()=> randomWord())
  const [guessedLetters,setGussedLetters] = React.useState([])
  // Drived values
  const numGuessesLeft = languages.length - 1
  const wrongGuessCount = 
      guessedLetters.filter(letter => !currentWord.includes(letter)).length
      const isGameWon = 
        currentWord.split("").every(letter => guessedLetters.includes(letter))
  const isGameLost = wrongGuessCount >= numGuessesLeft
  const isGameOver = isGameWon || isGameLost
  const lastGuessedLetter = guessedLetters[guessedLetters.length-1]
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)
  // Static values
  const alphabet ="abcdefghijklmnopqrstuvwxyz"
  function addGussedLetter(letter)  {
    setGussedLetters(prevLetters => 
      prevLetters.includes(letter) ?
      prevLetters :
      [...prevLetters,letter])
  }
  const allLanguages = languages.map((language,index)=>{
    const isLanguageLost = index < wrongGuessCount
    const className = clsx("chip",isLanguageLost && "lost")
    return (
      <span 
      key={language.name} 
      className={className}
      style={{
        backgroundColor: language.backgroundColor,
        color: language.color,
        padding: "8px 12px",
        borderRadius: "4px",
        fontWeight: "bold",
        whiteSpace:"nowrap"
      }}
    >
      {language.name}
      </span>
    )
  })
  
  const letterElements = currentWord.split("").map((letter,index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter) 
    const letterClassName = clsx(
      isGameLost && ! guessedLetters.includes(letter) && "missed-letter"
    )
    return (
     <span key={index}  className={letterClassName}>
        {shouldRevealLetter ? letter.toUpperCase() : ""}
       
        </span>
     )
})
  const keyboard = alphabet.split("").map((letter) => {
    const isGussed = guessedLetters.includes(letter)
    const isCorrect = isGussed && currentWord.includes(letter)
    const isWrong  = isGussed && !currentWord.includes(letter)
    const className  = clsx({
      correct: isCorrect,
      wrong: isWrong
    })
    return (
    <button className={className} 
            key={letter} 
            disabled ={isGameOver} 
            aria-disabled = {guessedLetters.includes(letter)}
            aria-label={`Letter ${letter}`}
            onClick={() => addGussedLetter(letter)}>
      {letter.toUpperCase()}</button>
      )
})


const gameStatusClass = clsx("game-status",{
  won: isGameWon,
  lost: isGameLost,
  farewell: !isGameOver && isLastGuessIncorrect
})
function renderGameStatus (){
  if(!isGameOver && isLastGuessIncorrect){
    return <p className="farewell-message">
          {getFarewellText(languages[wrongGuessCount-1].name)}
      </p>
  }
  if(isGameWon){
    return (
       <>
          <h2>You win</h2>
          <p>Well done!</p>
          </>
    )
  } 
  if(isGameLost){
    return (
          <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly</p>
          </>

    )
  }
}

  function resetGame(){
      setCurrentWord(randomWord())
      setGussedLetters([])
  }
  return(
    <main>
      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe from Assembly
        </p>
      </header>
      <section 
            aria-live="polite"
            role="status"
            className={gameStatusClass}>
        {renderGameStatus()}
      </section>
      <section className="languages">
            {allLanguages}
      </section>
      <section className="word">
        {letterElements} 
      </section>
      <section className="sr-only" aria-live="polite" role="status">
          <p>
            {currentWord.includes(lastGuessedLetter) ? 
              `Correct! The letter ${lastGuessedLetter} is in the word.` :
              `Sorry, the letter ${lastGuessedLetter} is not in the word.`}
          </p>
          You have {numGuessesLeft} attempts left.
          <p>Current word: {currentWord.split("").map(letter =>
            guessedLetters.includes(letter) ? letter + "." : "blank.").join(" ")}
          </p>

      </section>
      <section className="keyboard">
        {keyboard}
      </section>
      {isGameOver && <button onClick={resetGame} className="new-game">New Game</button>}
    </main>
  )
}