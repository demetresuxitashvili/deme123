import './App.css'
import {Product}  from './components/Product'

function App() {
  return (
    <>
      {/* შექმენით პროდუქტების მასივი. შემდეგ გამოიყენეთ useState, რომ cart variable შექმნათ. მისი default მნიშვნელობა კი პროდუქტების მასივი უნდა იყოს. დაარენდერეთ თითოეული პროდუქტი li თეგში საიტზე, map-ის საშუალებით. თქვენი მთავარი დავალებაა შექმნათ ფუნქციები clearCart (რომელიც მთლიანად გაასუფთავებს cart-ის მასივს.) და restoreCart, რომელიც დააბრუნებს საწყის სიას. */}
      <Product/>
    </>
  )
}

export default App