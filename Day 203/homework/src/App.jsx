import { useState } from 'react'
import './App.css'

function App() {
  // const [tasks, setTask] = useState(["Task2", "Task3", "Task4"])
  // const [progLangs, setProgLangs] = useState([])
  // const [colors, setColors] = useState(["red", "green", "blue"])
  // const [removeFirst, setRemoveFirst] = useState(["red", "green", "blue"])
  // const [clearFunc, setClearFunc] = useState(["pyton", "js", "c++", "html", "css", "java", "jsx", "jango"])
  const [fruits, setFruits] = useState(["apple", "banana"])
  // const addTask = () => {
  //   setTask(["Task1", ...tasks])
  // }
  // const addLang = () => {
  //   setProgLangs([...progLangs, "js"])
  // }
  // const removeColor = (index) => {
    // setColors(colors.filter((color, i) => i !== index))
  // }
  // const removeFirstItem = () => {
  //   setRemoveFirst(removeFirst.slice(1))
  // }
  // const clearAll = () => {
    // setClearFunc([])
  // }
  const addUniqueFruit = (newFruit) => {
    if(!fruits.includes(newFruit)){
      setFruits([...fruits, newFruit])
    }
    else{
      alert("this fruit is alerdy added!")
    }
  }

  return (
    <>
      {/* 2) გვაქვს state ცვლადი სახელწოდებით tasks (უნდა იყოს მასივი). default-ად მისი მნიშველობა უნდა იყოს [Task2, Task3, Task4]. დაწერე addTask() ფუნქცია, რომელიც ახალ დავალებას ჩაამატებს მასივის თავში. */}
      {/* <div>
        <button onClick={addTask}>add task</button>
        {
          tasks.map(elem => (
            <p>{elem}</p>
          ))
        }
      </div> */}

      {/* 3) გვაქვს state ცვლადი სახელწოდებით programming_langs (უნდა იყოს მასივი). დაწერე addLang() ფუნქცია, რომელიც ახალ თეგს ჩაამატებს მასივის ბოლოში spread ოპერატორის გამოყენებით. */}
      {/* 12-15 ხაზები ნახე */}

      {/* 4) გვაქვს tate ცვლადი სახელწოდებით colors. მისი default მნიშვნელობა იყოს ['red', 'green', 'blue']). დაწერე removeColor() ფუნქცია, რომელიც .filter() მეთოდით წაშლის ელემენტს მითითებული ინდექსის მიხედვით. */}
      {/* <div>
        {
          colors.map((color, index) => (
            <div key={index}>
              <p>{color}</p>
              <button onClick={() => removeColor(index)}>Remove</button>
            </div>
          ))
        }
      </div> */}

      {/* 5) დაწერე removeFirstItem() ფუნქცია, რომელიც წაშლის მასივიდან პირველ ელემენტს და განაახლებს state-ს. */}
      {/* <div>
        <div>
              <button onClick={removeFirstItem}>Remove</button>
            </div>
        {
          removeFirst.map((color, index) => (
            <div key={index}>
              <p>{color}</p>
            </div>
          ))
        }
      </div> */}

      {/* 6) დაწერე clearAll() ფუნქცია, რომელიც items state-ს გახდის სრულიად ცარიელ მასივს */}
      {/* <div>
        {
          clearFunc.map((el, index) => (
            <div key={index}>
              <p>{el}</p>
            </div>
          ))
        }
        <button onClick={clearAll}>Remove All</button>
      </div> */}

      {/* 7) გვაქვს const [fruits, setFruits] = useState(['apple', 'banana']). დაწერე addUniqueFruit(newFruit) ფუნქცია, რომელიც ახალ ხილს ჩაამატებს მხოლოდ იმ შემთხვევაში, თუ ის უკვე არ არის მასივში. */}
      <div>
        {
          fruits.map((el, index) => (
            <p key={index}>{el}</p>
          ))
        }
        <button onClick={() => addUniqueFruit("orange")}>Add new fruit</button>
      </div>
    </>
  )
}

export default App
