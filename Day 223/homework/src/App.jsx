import './App.css'
// 1) გადაიმეორეთ DOM-ი მოცემული დოკუმენტის მიხედვით. (აუცილებლად!!)
// https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model
// გადავიმეორე

// useRef-ის გამოყენებით შეასრულეთ დავალებები:
// 2) შექმენი წამზომი Start და Stop ღილაკებით. როდესაც Start-ს დააჭერ, ეკრანზე წამები უნდა იზრდებოდეს (მაგალითად, ყოველ წამში 1-ით მეტი). როდესაც Stop-ს დააჭერ, ათვლა უნდა გაჩერდეს.
// import Timer from './components/Timer'

// 3) შექმენი input, სადაც ტექსტს შეიყვან. დაითვალე რენდერების რაოდენობა და ეკრანზე გამოიტანე ტექსტი: "ეს კომპონენტი დარენდერდა X-ჯერ".
import Render from "./components/Render"

function App() {
  return (
    <>
      {/* 1 */}
      {/* <Timer/> */}
      {/* 2 */}
      <Render/>
    </>
  )
}

export default App