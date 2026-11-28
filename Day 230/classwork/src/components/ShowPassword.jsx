import { useRef } from "react";

export default function ShowPassword(){
    const typer = useRef(null)
    const img1 = "https://cdn-icons-png.flaticon.com/512/6684/6684701.png"
    const img2 = "https://static.vecteezy.com/system/resources/thumbnails/006/086/018/small/preview-show-interface-icon-free-vector.jpg"
    const handle = () => {
        const input = typer.current
        const imgF = document.getElementById("img")
        if(input.type === "password"){
            input.type = "text"
            imgF.src = img2
        }
        else{
            input.type = "password"
            imgF.src = img1
        }
    
    }
    return (
        <div>
            <input type="password" ref={typer} placeholder="enter password: "/>
            <button onClick={handle}><img src={img1} id="img"/></button>
        </div>
    )
}