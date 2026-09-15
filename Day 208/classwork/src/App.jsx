import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // დაწერეთ counter აპი: ჰქონდეს increment, decrement, reset. (counter-ი აუცილებლად useState-ით უნდა დაწეროთ).
  // ყოველი count-ის ცვლილებაზე გაუშვით useEffect-ის კოდი, რომელიც კონსოლში დალოგავს: 'Count is: {count}'.
  // ასევე, დაწერეთ return statement, რომ გაასუფთავოთ useEffect-ის კოდი.
  function increment(){
    setCount(count+1)
  }
  function decrement(){
    setCount(count-1)
  }
  function reset(){
    setCount(0)
  }
  useEffect(() => {
    alert(`count is ${count}`)
    return () => {
      console.log("code is cleared!")
    }
  }, [count])
  return (
    <>
      <p>{count}</p>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
    </>
  )
}

export default App