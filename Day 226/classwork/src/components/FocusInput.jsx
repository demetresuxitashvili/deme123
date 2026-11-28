import { useRef } from "react";

export default function FocusInput(){
    const inputRef = useRef(null)
    const handleClick = () => {
        inputRef.current.focus()
        document.getElementById("")
    }
    return (
        <div>
            <button onClick={handleClick}>focus on input</button>
            <input type="text" id="inp" ref={inputRef}/>
        </div>
    )
}
// input-ის და ref-ის დასაკავშირებად input-ში გვჭირდება ატრიბუტი ref-ი