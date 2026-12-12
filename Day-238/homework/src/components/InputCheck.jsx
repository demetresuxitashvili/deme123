import { useState } from "react"

export default function inputCheck() {
    const [df, setDf] = useState(false)
    const alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
    const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
    const hendlear = (e) => {
            const alphF = e.target.value.split('').filter((x) => alphabet.includes(x)) 
            const numbF = e.target.value.split('').filter((x) => numbers.includes(x))
            alphF.length >= 1 && numbF.length >= 1 && e.target.value.length >= 8 ? setDf(true) : setDf(false)
        }
    return (
        <div>
            <input type="text" onChange={hendlear}/>
            <p>{df ? '✓' : '✕'}</p>
        </div>
    )
}