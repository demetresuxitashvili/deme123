import { useState, useEffect} from "react"

function Timer(){
    const [second, setSecond] = useState(0)
    useEffect(() => {
        const inteval = setInterval(() => {
            setSecond((prev) => prev + 1)
        }, 1000)
        return () => {
            clearInterval(inteval)
        }
    }, [])
    return (
        <div>
            <p>{second}</p>
        </div>
    )
}

export {Timer}