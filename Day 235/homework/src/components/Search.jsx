import { useState, useMemo } from "react";
const fruits_list = [
    "Apple",
    "Banana",
    "Cherry",
    "Date",
    "Elderberry",
    "Fig",
    "Grape",
    "Honeydew",
    "Jackfruit",
    "Kiwi",
    "Lemon",
    "Mango",
    "Nectarine",
    "Olive",
    "Peach",
    "Quince",
    "Raspberry",
    "Strawberry",
    "Tangerine",
    "Watermelon"
]

export default function Search() {
    const [count, setCount] = useState(0)
    const [lstn, setLstn] = useState("")
    const filtered_search = useMemo(() => {
        return fruits_list.filter((e) => e.toLowerCase().includes(lstn.toLowerCase()))
    }, [lstn])
    return (
        <>
            <input type="text" onChange={(e) => {setLstn(e.target.value)}}/>
            {
                filtered_search.map((el, i) => (
                        <div key={i}>
                            <p>{el}</p>
                        </div>
                ))
            } <br/>
            <p>{count}</p>
            <button onClick={() => setCount(count+1)}>click to plus</button>
        </>
    )
}