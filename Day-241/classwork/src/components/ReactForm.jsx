import { useState } from "react";

export default function ReactForm(){
    const [studentId, setStudentId] = useState("")
    return (
        <div>
            <input type="text" onChange={(e) => setStudentId(e.target.value)} value={studentId}/>
            <h1>{studentId}</h1>
        </div>
    )
}