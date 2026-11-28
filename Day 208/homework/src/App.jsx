import './App.css'

// 2) შექმენი Count კომპონენტი, სადაც გექნება გაზრდისა და შემცირების ღილაკები. ყოველ ჯერზე, როდესაც count state შეიცვლება, useEffect-მა უნდა განაახლოს ბრაუზერის ტაბის სათაური (document.title), მაგალითად ასე: "Count: 5".
// import { Count } from './components/Count'

// 3) შექმენი წამზომის კომპონენტი, რომელიც ეკრანზე წამების ათვლას ახდენს. ეფექტში გამოიყენე setInterval ფუნქცია, რომელიც ყოველ 1 წამში გაზრდის ათვლილი წამების რაოდენობას. გასუფთავების ფუნქციაში აუცილებლად გამოიძახე clearInterval.
// import { Timer } from './components/Timer'

// 4) შექმენი ღილაკი, რომელიც ცვლის isDarkMode state-ს (true / false). useEffect-ში ადევნე თვალი ამ state-ს და ყოველ ცვლილებაზე document.body.style.backgroundColor-ს მიანიჭე შავი ან თეთრი ფერი იმის მიხედვით, ჩართულია თუ არა Dark Mode.
// import { BackgroundSwitcher } from './components/BackgroundSwitcher'

// 5) შექმენი textarea ინპუტი და state ტექსტისთვის. useEffect-ში ადევნე თვალი ტექსტის სიგრძეს. თუ შეყვანილი სიმბოლოების რაოდენობა გადააჭარბებს 50-ს, ეფექტიდან გამოიტანე alert("ლიმიტი ამოწურულია!") ან განაახლე ცალკე warningMessage state.
// import { TextArea } from './components/TextArea'

// 6) შექმენი სამი ღილაკი: 'red', 'blue' და 'yellow' და შესაბამისი state selectedColor. useEffect-ში ადევნე თვალი არჩეულ ფერს და შეცვალე სპეციალური დივ-კონტეინერის ფონი არჩეული მნიშვნელობის მიხედვით.
// import ColorSwitcher from './components/ColorSwitcher'

// 7) შექმენი input ველი, სადაც მომხმარებელი წერს თავის სახელს. ყოველ ჯერზე, როდესაც სახლის state შეიცვლება, useEffect-მა ეს სახელი უნდა შეინახოს ბრაუზერის მეხსიერებაში localStorage.setItem('username', name) ბრძანებით.
import { StorageName } from './components/StorageName'

function App() {
  return (
    <>
      {/* 2 */}
      {/* <Count/> */}
      {/* 3 */}
      {/* <Timer/> */}
      {/* 4 */}
      {/* <BackgroundSwitcher/> */}
      {/* 5 */}
      {/* <TextArea/> */}
      {/* 6 */}
      {/* <ColorSwitcher/> */}
      {/* 7 */}
      <StorageName/>
    </>
  )
}

export default App