import { useState, useEffect } from 'react'
import fetchApiData from "./api/simpsons.js";

import Card from "./components/Card.jsx"
import Scoreboard from "./components/Scoreboard.jsx"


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
      setCharacters(await fetchApiData())
    }
    loadData()
  }, [])
  const randomisedCharacters = randomiseArray(characters)
  return (
      <>
        <Scoreboard/>
        <div className="cards">
          {randomisedCharacters.map(char => <Card key={char.id} id={char.id} name={char.name} imageUrl={char.imageUrl}/>)}
        </div>
      </>
        )
        }

export default App
