import { useRef } from "react";

export default function FocusInput(){
    const inputRef = useRef(null)
    const handleClick = () => {
        inputRef.current.focus()
        inputRef.current.select()
    }
    return (
        <div>
            <button onClick={handleClick}>focus on input</button>
            <input type="text" ref={inputRef}/>
        </div>
    )
}