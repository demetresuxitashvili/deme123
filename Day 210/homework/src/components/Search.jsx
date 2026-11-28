import { useState, useEffect } from "react";

function Search(){
    const [searchTerm, setSearchTerm] = useState("")
    useEffect(() => {
        const timeoutId = () => {
            setTimeout(() => {
                console.log(`Fetching data for ${searchTerm}`)
            }, 1000);
        }
        return () => {
            clearTimeout(timeoutId)
        }
    })
    return (
        <div>
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
            <h1>{searchTerm}</h1>
        </div>
    )
}

export default Search