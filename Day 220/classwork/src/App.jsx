import './App.css'
// შექმენით ცვლადი volume. რომელიც თავიდან იქნება 50. ეს მნიშვნელობა ეკრანზე h1-ში გამოიტანეთ. დაამატეთ ღილაკები + და -. პლიუსზე დაკლიკებისას volume state-ს მოუმატეთ ერტთი, ხოლო მინუსზე დაკლიკებისას გამოაკელით ერთი. გამოიყენეთ useEffectEvent-, რომ ყოველ წამში კონსოლში დაიბეჭდოს volume-ის მიმდინარე მნიშვნელობა. (ამისთვის useEffect-ში setInterval-ის დამატება დაგჭირდებათ).
import Volume from './components/Volume'

function App() {
  return (
    <>
      <Volume/>
    </>
  )
}

export default App