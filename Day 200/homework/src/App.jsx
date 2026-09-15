import { useState } from 'react'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  // const [showReact, setShowReact] = useState(false)
  const [bgswitcher, setBgswitcher] = useState(false)
  // function increment(){
  //   setCount(count+1)
  // }
  // function decrement(){
  //   setCount(count-1)
  // }
  // function reset(){
  //   setCount(0)
  // }
  // const showHide= () => {
  //   setShowReact(!showReact)
  // };
  const changdeMode = () => {
    setBgswitcher(!bgswitcher)
  }

  return (
    <>
      {/* 1) გაიარეთ Level 200-ში მოცემული თავები. */}
      {/* გავაკეთე */}

      {/* 2) useState() hook-ის გამოყენებით დაწერეთ counter აპლიკაცია, რომელსაც ექმენა Increment, Decrement და Reset ფუნქცია. Reset ფუნქციამ Count-ის მნიშვნელობა 0 უნდა გახადოს. დაამატეთ ლოგიკა: როდესაც რიცხვი დადებითი იქნება იგი მწვანედ გამოაჩინეთ, როცა უარყოფითი იქნება წითლად ხოლო როდესაც 0 იქნება ლურჯად. გამოიყენეთ ternary ოპერატორი. */}
      {/* <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
      <p style={{color: count > 0 ? "green" : count < 0 ? "red" : "blue"}}>{count}</p> */}

      {/* 3) useState() hook-ის გამოყენებით შექმენით ღილაკი, რომელზე დაეჭერამაც ეკრანზე ხან უნდა გამოაჩინოს, ხან კი დამალოს რეაქთის ლოგოს ფოტო. */}
      {/* <div>
        <button onClick={showHide}>{showReact ? 'hide' : 'show'}</button>
  
        {showReact && (
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTw3HApB4bsvabXW3L14cV-LhFo0L71QmEESJN3vW9Ow&s" alt="" />
        )}
      </div> */}

      {/* 4) შექმენით ღილაკი, რომელიც ყოველ დაჭერაზე საიტის უკანა ფეპნს შეცვლის. (ხან LightMode, ხან DarkMode უნდა იყოს.) */}
      <div style={{backgroundColor: bgswitcher ? "white" : "black", minHeight: "100vh"}}>
        <button onClick={changdeMode}>{bgswitcher ? "dark mode" : "white mode"}</button>
        <h1>ajidawifhasihsduifh8aeyfqsuhfu8duudhduhcuchdeuhcuewvf</h1>
      </div>

      {/* 5) შექმენით Post კომპონენტი, სადაც მოცემული იქნება ფოტო და პოსტის ტექსტი, მასში ასევე დაამატეთ Like კომპონენტი. Like კომპონენტი შემდეგნაირად უნდა მუშაობდეს: კომპონენტში შექმენით 'Like' ღილაკი, რომელზე დაჭერისას მოწონების სტატუსი გააქტიურდება: მაგ ლაიქი/გული გაფერადდება. მასზე დაკლიკებამ ლაიქების რაოდენობა 1-ით უდა გაზარდოს, ხოლოდ როდესაც აქტიური არ იქნება ლაიქების რაოდენობა უნდა მოაკლდეს. მაქსიმალურად გასტილეთ ეს კომპონენტი და საიტზე მინიმუმ 5 განსხვავებული პოსტი დაარენდერეთ map-ის საშუალებით. */}
      
    </>
  )
}

export default App