import { useState, useEffect } from "react"

function Count(){
    const [count, setCount] = useState(0)
    function plus(){
        setCount(count+1)
    }
    function minus(){
        setCount(count-1)
    }
    function reset(){
        setCount(0)
    }
    useEffect(() => {
        alert(`count is ${count}`)
        return () => {
            console.log("count is updated!")
        }
    })
    return (
        <div>
            <p>{count}</p>
            <button onClick={plus}>plus</button>
            <button onClick={minus}>minus</button>
            <button onClick={reset}>reset</button>
        </div>
    )
}

export {Count}