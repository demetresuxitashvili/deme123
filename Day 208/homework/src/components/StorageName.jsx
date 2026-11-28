import { useState, useEffect } from "react";

function StorageName(){
    const [name, setName] = useState(() => {
        return localStorage.getItem("username") || ""
    })
    useEffect(() => {
        localStorage.setItem("username", name)
    }, [name])
    return (
        <div>
            <input type="text" onChange={e => setName(e.target.value)} placeholder="enter name" value={name}/>
        </div>
    )
}

export {StorageName}