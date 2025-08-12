import {useState, useEffect} from 'react'
import fetchApiData from "./api/simpsons.js";

import Card from "./components/Card.jsx"
import Scoreboard from "./components/Scoreboard.jsx"

import simpsonsLogo from './assets/simpsons-logo.png'
import './App.css'

function randomiseArray(array) {
  let randomised = Array(array.length).fill(null)
  for (let item of array) {
    let inserted = false
    while(!inserted) {
      const index = Math.floor((Math.random() * array.length))
      if (!randomised[index]) {
        randomised[index] = item
        inserted = true
      }
    }
  }
  return randomised
}

function App() {
  const [characters, setCharacters] = useState([])
  useEffect(() => {
    async function loadData() {
      const data = await fetchApiData()
      setCharacters(data.slice(0, 12))
    }
    loadData()
  }, [])
  const randomisedCharacters = randomiseArray(characters)

  const [bestScore, setBestScore] = useState(0)
  const [score, setScore] = useState(0)
  const [clickedCards, setClickedCards] = useState([])

  function cardChosen(id) {
    if (clickedCards.includes(id)) {
      alert("YOU LOSE!")
      setBestScore(score)
      setScore(0)
      setClickedCards([])
    } else {
      setClickedCards([...clickedCards, id])
      setScore(score + 1)
    }
  }

  return (
      <>
        <Scoreboard score={score} bestScore={bestScore}/>
        <div className="cards">
          {randomisedCharacters.map(char => <Card key={char.id} id={char.id} name={char.name} imageUrl={char.imageUrl}
                                            cardChosen={(id) => cardChosen(id)}/>)}
        </div>
      </>
        )
        }

export default App
