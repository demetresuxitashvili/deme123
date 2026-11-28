import { Link } from "react-router-dom";

export default function Main(){
    return (
        <div>
            <h1>this is main page</h1>
            <button id="btn1"><Link to={"/Faq"} id="a2">go to Faqs page</Link></button>
        </div>
    )
}