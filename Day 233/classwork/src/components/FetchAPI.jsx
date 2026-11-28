import { useState, useEffect } from "react";

export default function FetchAPI(){
    const [time, setTime] = useState(null)
    useEffect(() => {
        fetch("https://wttr.in/Tbilisi?format=j1")
            .then((response) => console.log(response.json))
            .then((data) => setTime(data))
    }, [])
    return (
        <div>
            {
                time.map(el => (
                    <p>{el.pressure}</p>
                    // <p>{el.FeelsLikeF}</p>
                ))
            }
        </div>
    )
}