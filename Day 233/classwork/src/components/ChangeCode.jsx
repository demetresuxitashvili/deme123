import { useEffect, useState } from 'react'

export default function ChangeCode() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log(`count შეიცვალა და გახდა: ${count}`);
    }, [count]);
    return (
        <div>
            <p>{count}</p>
            <button onClick={() => setCount(count+1)}>plus</button>
            <button onClick={() => setCount(count-1)}>minus</button>
            <button onClick={() => setCount(0)}>reset</button>
        </div>
    )
}