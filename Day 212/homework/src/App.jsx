import './App.css'
// 2) გადაიმეორეთ და გაიხსენეთ API fetching, promise-ები, async/await-ი აუცილებლად!!
// ok

// 3) შექმენით მარტივი ფორმა input ველებით (მაგ.: სახელი და იმეილი). დაწერეთ useEffect, რომელიც კომპონენტის რენდერის შემდეგ console-ში დაბეჭდავს შეტყობინებას, რომ კომპონენტი წარმატებით დარენდერდა.
// import InputForm from './components/InputForm'

// 4) შექმენით წამზომის (timer) კომპონენტი, რომელიც setInterval-ით ყოველ წამში თვლის დროს და გამოაქვს პარაგრაფის სახიღ. აუცილებლად დააბრუნეთ გაწმენდის ფუნქცია (cleanup function / clearInterval), რათა კომპონენტის ეკრანიდან გაქრობისას ტაიმერმა არ გააგრძელოს მუშაობა მეხსიერებაში.
// import Timer from './components/Timer'

// 5) შექმენით ეფექტი, რომელიც window.addEventListener('resize', ...)-ის საშუალებით აკვირდება ფანჯრის სიმაღლეს და ინახავს მას state-ში. დაწერეთ შესაბამისი cleanup ფუნქცია removeEventListener-ისთვის, როდესაც კომპონენტი იშლება.
// import WindowSize from './components/WindowSize'

// 6) შექმენით ორი დამოუკიდებელი state (მაგ.: count და text). დაწერეთ useEffect, რომელიც dependency array-ში მხოლოდ count-ს მოითხოვს. დარწმუნდით, რომ ეფექტი გაეშვება count-ის ცვლილებისას და არ გაეშვება text-ის შეყვანისას.
// import Count from './components/Count'

// 7) გამოიყენეთ უფასო API (მაგ.: JSONPlaceholder ან ReqRes). useEffect-ის შიგნით გააშვით fetch მოთხოვნა მომხმარებლების სიის წამოსაღებად, შეინახეთ მიღებული მონაცემები state-ში და გამოიტანეთ ეკრანზე. გაითვალისწინეთ ჩატვირთვის (loading) მდგომარეობაც.
// import ThemeAPI from './components/ThemeAPI'

// 8) შეასწორეთ მოიცემული კომპონენტი react-ის კაუჭების წესის მიხედვით.

// import React, { useState } from 'react';

// function UserProfile({ userId }) {
//   const [user, setUser] = useState(null);

//     useEffect(() => {
//      if (userId) {
//          fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//          .then((response) => response.json())
//          .then((data) => setUser(data));
//     }, [userId]);
//   }

//   return (
//     <div>
//       {user ? <h3>{user.name}</h3> : <p>მომხმარებელი არ არის არჩეული</p>}
//     </div>
//   );
// }

// export default UserProfile;
// შეცდომებია: არასწორედ ვაიმპორტებთ, იუსეფექტი გვაქვს დაიმპორტებული და და არ ვიყენებთ, იუსეფექთი გვიწერია იფში და ყველაფერი ჩავასწორე

// 9) შექმენით კომპონენტი, რომელიც აკეთებს ორ სხვადასხვა რამეს: ინახავს theme-ს (dark/light) localStore-ში და პარალელურად აკეთებს API-დან პროდუქტების Fetch-ს. დაყავით ეს ორი ლოგიკა ორ ცალკეულ useEffect ჰუკში.
import Theme from './components/Theme'

function App() {
  return (
    <>
      {/* 1 */}
      {/* <InputForm/> */}
      {/* 2 */}
      {/* <Timer/> */}
      {/* 3 */}
      {/* <WindowSize/> */}
      {/* 4 */}
      {/* <Count/> */}
      {/* 5 */}
      {/* <ThemeAPI/> */}
      {/* 7 */}
      <Theme/>
    </>
  )
}

export default App