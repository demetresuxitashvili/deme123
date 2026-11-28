import { useEffect, useState } from "react";

function InputForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        console.log("Component successfully rendered");
    }, [name, email]);

    return (
        <div>
            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
        </div>
    );
}

export default InputForm;