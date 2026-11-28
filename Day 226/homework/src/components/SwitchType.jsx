import { useRef } from "react";

function SwitchType() {
    const passwordRef = useRef(null);
    const handle = () => {
        const input = passwordRef.current;
        if (input.type === "password") {
            input.type = "text";
        } else {
            input.type = "password";
        }
    }
    return (
        <div>
            <input ref={passwordRef} type="password" placeholder="Enter password" /> <br/>
            <button onClick={handle}>Show password / Hide Password</button>
        </div>
    )
}

export default SwitchType;