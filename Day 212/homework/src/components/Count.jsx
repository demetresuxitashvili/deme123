import { useState, useEffect, use, useEffectEvent } from "react";

function Count(){
    const [count, setCount] = useState(0)
    const [text, setText] = useState("")
    function increment(){
        setCount(count+1)
    }
    function decrement(){
        setCount(count-1)
    }
    function reset(){
        setCount(0)
    }
    useEffect(() => {
        alert(`count is updated ${count}`)
    }, [count])
    return (
        <div>
            <p>{count}</p>
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
            <button onClick={reset}>reset</button>
            <input type="text" value={text} placeholder="enter text: "
            onChange={(e) => setText(e.target.value)}/>
        </div>
    )
}

export default Count