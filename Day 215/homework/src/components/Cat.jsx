import { useState, useEffect } from "react";

export default function Cat(){
    const [info, setInfo] = useState([])
    useEffect(() => {
        fetch("https://catfact.ninja/fact")
        .then(response => response.json())
        .then((data) => {
            setInfo(data)
        })
        .catch((err) => {
            console.error(err)
        })
    })
    return (
        <div>
            <h1>cat fact</h1>
            {
                info.map((i, elem) => (
                    <li key={i}>{elem.fact}</li>
                ))
            }
        </div>
    )
}