import { useState, useEffect } from "react";

function BackgroundSwitcher(){
    const [color, setColor] = useState(0)
    const handleClick = () => {
        setColor(color+1)
        if(color % 2 === 0){
            document.body.style.backgroundColor = "black"
        }
        else{
            document.body.style.backgroundColor = "white"
        }
    }
    useEffect(() => {
        alert("color updated!")
    }, [])
    return (
        <div>
            <button onClick={handleClick}>switch color</button>
        </div>
    )
}

export {BackgroundSwitcher}