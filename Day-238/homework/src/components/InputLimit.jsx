import { useEffect, useState } from "react"

export default function InputLimit(){
    const [count, setCount] = useState(0)
    useEffect(() => {
        if(count >= 100){
            document.getElementById('p1').style.color='red'
            alert("text's length should not be over 100")
            return
        }
        document.getElementById('p1').style.color='black'
    },[count])

    return (
        <div>
            <input id="inp1" onChange={(e) => setCount(e.target.value.length)} type="text"/>
            <p id="p1">text's length should not be over 100</p>
            <p id="p2">{count} / 100</p>
        </div>
    )
}