import { useState, useEffect } from "react";

export default function OddOrEven(){
    const [count, setCount] = useState(0)
    useEffect(() => {
        count % 2 === 0 ? console.log(`რიცხვი კენტია ${count}`) : console.log(`რიცხვი ლუწია ${count}`)
    }, [count])
    return (
        <div>
            <p>{count}</p>
            <button onClick={() => setCount(count+1)}>plus</button>
            <button onClick={() => setCount(count-1)}>minus</button>
            <button onClick={() => setCount(count+5)}>plus 5</button>
            <button onClick={() => setCount(count-5)}>minus 5</button>
            <button onClick={() => setCount(count+10)}>plus 10</button>
            <button onClick={() => setCount(count-10)}>minus 10</button>
        </div>
    )
}