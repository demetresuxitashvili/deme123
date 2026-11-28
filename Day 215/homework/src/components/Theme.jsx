import { useEffect, useState } from "react";

export default function Theme(){
    const [mode, setMode] = useState(0)
    const [products, setProducts] = useState([])
    const handleClick = () => {
        setMode(mode+1)
        if(mode % 2 === 0){
            document.body.style.backgroundColor = "white"
        }
        else{
            document.body.style.backgroundColor = "black"
        }
    }
    useEffect(() => {
        localStorage.setItem("theme", mode)
    }, [mode])
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/photos")
            .then((response) => response.json())
            .then((data) => {
                setProducts(data)
            })
            .catch((error) => {
                console.error(error)
            })
    }, [])
    return (
        <div>
            <h1 style={{color: mode % 2 === 0 ? "white" : "black"}}>users list</h1>
            <ol>
                <button onClick={handleClick}>switch mode dark/light</button>
                {
                    products.map(product => (
                        <li key={product.id} style={{color: mode % 2 === 0 ? "white" : "black"}}>title is {product.title}, photo is <img src={product.url}/></li>
                    ))
                }
            </ol>
        </div>
    )
}