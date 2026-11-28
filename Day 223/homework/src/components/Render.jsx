import { useState, useRef } from "react";

export default function Render(){
    const [text, setText] = useState("")
    const count = useRef(0)
    return (
        <div>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="შეიყვანე ტექსტი"/>
            <p>ამ კომპონენტში დარენდერდა {count.current += 1}-ჯერ</p>
        </div>
    )
}