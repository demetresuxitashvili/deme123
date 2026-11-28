import { useState, useRef, useEffect } from "react";

export default function Timer(){
    const [timer, setTimer] = useState(0)
    const count = useRef(0)
    useEffect(() => {
        let interval = setInterval(() => {
            if(count.current === "1"){
                setTimer((prev) => prev+=1)
            }
        }, 1000)
    return () => clearInterval(interval)
    }, [])
    return (
        <div>
            <p>{timer}</p>
            <button onClick={() => count.current = "1"}>start</button>
            <button onClick={() => count.current = "0"}>stop</button>
        </div>
    )
}