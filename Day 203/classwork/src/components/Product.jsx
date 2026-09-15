import { useState } from "react";

function Product(){
    const [product, setProduct] = useState([
        {
            product: "apple",
            id: 100
        },
        {
            product: "banana",
            id: 150
        },
        {
            product: "mango",
            id: 200
        }
    ])
    function handdleClick(){
        setProduct([])
    }
    function restoreCart(){
        setProduct(product)
    }
    return (
        <div>
            <h1>Products</h1>
            <ul>
                {setProduct.map((item, index) => {
                <li key={index}>{item}</li>})}
            </ul>
            <button onClick={handdleClick}>delete</button>
            <button onClick={restoreCart}>restore</button>
        </div>
    )
}

export {Product}