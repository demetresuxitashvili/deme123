import { useState, useMemo } from "react";

export default function Count(){
    const [count, setCount] = useState(0)
    const [theme, setTheme] = useState(false)
    const lstn = useMemo(() => {
        let i2 = 1
        for(let i = 1; i < count + 1; i ++){
            i2 = i2*i
        }
        return i2
    }, [count])
    return (
        <div style={{backgroundColor: theme ? "black" : "white"}}>
            <p>{count}</p>
            <button onClick={() => setCount(count+1)}>plus</button>
            <button onClick={() => setCount(count-1)}>minus</button>
            <button onClick={() => setCount(0)}>reset</button>
            <button onClick={() => setTheme(!theme)}>switch theme</button>
            {lstn}
        </div>
    )
}