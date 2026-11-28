import { useState, useEffect, useEffectEvent } from "react";

export default function Volume(){
    const [sound, setSound] = useState(50)
    const increase = () => {
        setSound(sound+1)
    }
    const deacrease = () => {
        setSound(sound-1)
    }
    const updatedVolume = useEffectEvent(() => {
        console.log("Volume updated", sound)
    })
    useEffect(() => {
        setInterval(() => {
            updatedVolume()
        }, 1000)
    }, [sound])
    return (
        <div>
            <h1>{sound}</h1>
            <button onClick={increase}>+</button>
            <button onClick={deacrease}>-</button>
        </div>
    )
}