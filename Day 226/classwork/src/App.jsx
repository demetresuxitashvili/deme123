import './App.css'
// 1) საიტზე დაამატეთ input-ის ველი და Focus ღილაკი. გამოიყენეთ useRef, იმისთვის რომ Focus ღილაკზე დაჭერამ ინფუთის focus გამოიწვიოს, ამასთანავე input-ის ბორდერი უნდა გახდეს წითელი ფერის.
import FocusInput from './components/FocusInput'

function App() {
  return (
    <>
      <FocusInput/>
    </>
  )
}

export default App