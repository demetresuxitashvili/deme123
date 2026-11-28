import { useState, useEffect } from "react";

export default function PrjApi(){
    const [api, setApi] = useState([])
    const [load, setLoad] = useState(false)
    useEffect(() => {
        setLoad(true)
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setApi(data))
            .catch((err) => console.error(err))
    }, [])
    return (
        <>
            <p>{load ? "" : "Loading..."}</p>
            {
                api.map((el) => (
                    <div>
                        <p style={{border: "2px solid black", padding: "5px"}}>names: {el.name}</p>
                        <p style={{border: "2px solid blue", padding: "5px"}}>usernames: {el.username}</p>
                        <p style={{border: "2px solid grey", padding: "5px"}}>emails: {el.email}</p>
                        <p style={{border: "2px solid white", padding: "5px"}}>websites: {el.website}</p>
                    </div>
                ))
            }
        </>
    )
}