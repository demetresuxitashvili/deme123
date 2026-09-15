import './App.css'
import { useState } from 'react'

function App() {
  const [stateValue, setValue] = useState("")
  const handleEvent = (event) => {
    setValue(event.target.value)
  }
  return (
    <>
      {/* შექმენით input ველი და შეიყვანეთ ტექსტი. გამოიყენეთ useState ჰუკი, რომ ველში შეყვანილი ტექსტი პარაგრაფში აისახოს წერის დროს. */}
      <input type="text" onChange={handleEvent}/>
      <p>enter text: {stateValue}</p>
    </>
  )
}

export default App