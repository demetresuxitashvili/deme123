import { useState, useEffect } from "react";

function WindowSize(){
    const [size, setSize] = useState(window.innerWidth)
    useEffect(() => {
        const handleResize = () => {
            console.log("resizing...")
            setSize(window.innerWidth)
        }
        window.addEventListener("resize", handleResize)
        return () => {
            window.removeEventListener("resize", handleResize)
        }
    })
    return (
        <div>
            <h1>{size}</h1>
        </div>
    )
}

export default WindowSize