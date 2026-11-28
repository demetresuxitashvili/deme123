import './App.css'
// 1) შექმენით counter აპლიკაცია useState-ით. დაამატეთ handleIncrement და handleDecrement ფუნქციები, ასევე count-ის მნიშვნელობა გამოიტანეთ ეკრანზე, შესაბამის ღილაკებთან ერთად. ასევე შექმენით useRef ჰუკით countRef ცვლადი და გაზარდეთ/შეამცირეთ მისი მნიშვნელობა handleIncrement და handleDecrement ფუნქციებში. გამოიტანეთ state ცვლადი და useRef ცვლადი ერთად ორივე ფუნქციის ბოლოში და დააკვირდით მათ შორის განსხვავებას.
// დავალების შესრულების და ტერმინალზე დაკვირვების შემდეგ კომენტარით ახსენით რატომაა ასეთი განსხვავება useState და useRef ჰუკებს შორის.
import Count from './components/Count'

function App() {
  return (
    <>
      {/* 1 */}
      <Count/>
    </>
  )
}

export default App