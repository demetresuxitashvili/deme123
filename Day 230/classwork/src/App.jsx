import './App.css'
// 1) შექმენი პაროლის შესაყვანი ველი (type="password"). ინფუთის ველის გვერდზე დაამატე თვალის icon. useRef-ის დახმარებით დაწერეთ მსგავსი ლოგიკა: ამ icon-ზე დაკლიკებისას ველში ჩაწერილი პაროლი უნდა გამოჩნდეს, კიდევ ერთხელ დაკლიკებისას ისევ დაიმალოს.
import ShowPassword from './components/ShowPassword'

function App() {
  return (
    <>
      <ShowPassword/>
    </>
  )
}

export default App