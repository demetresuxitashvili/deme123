import { useState, useEffect } from "react";

function TextArea(){
    const [warningMessage , setWarningMessage] = useState("")
    const [text, setText] = useState("")
    useEffect(() => {
        if(text.length === 50){
            setWarningMessage("ლიმიტი ამოიწურა!")
        }
        else{
            setWarningMessage("")
        }
    }, [text])
    return (
        <div>
            <p>{text.length}</p>
            <textarea value={text} onChange={(e) => setText(e.target.value)}></textarea>
            {
                warningMessage && alert(warningMessage)
            }
        </div>
    )
}

export {TextArea}