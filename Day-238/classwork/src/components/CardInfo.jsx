import { useState, useEffect } from "react";

export default function CardInfo(){
    const [cardNumber, setCardNumber] = useState("")
    const [expirationDate, setExpirationDate] = useState("")
    const [cvv, setCvv] = useState("")
    useEffect(() => {
        if(cvv.length > 4){
            alert("cvv is to long!")
            setCvv("")
        }
    }, [cvv])
    return (
        <div>
            <h1>Card Info</h1>
            <input onChange={(e) => setCardNumber(e.target.value)} type="text" value={cardNumber} placeholder="enter your card number: "/>
            <input onChange={(e) => setExpirationDate(e.target.value)} type="text" value={expirationDate} placeholder="enter your expiration date: "/>
            <input onChange={(e) => setCvv(e.target.value)} type="text" value={cvv} placeholder="enter your cvv: "/>
            <h1>this is your card's info</h1>
            <h3>your card number is: {cardNumber}</h3>
            <h3>your expiration date is: {expirationDate}</h3>
            <h3>your cvv is: {cvv}</h3>
        </div>
    )
}