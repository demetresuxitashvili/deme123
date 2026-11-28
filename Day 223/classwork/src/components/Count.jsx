import { useState, useRef } from "react";

export default function Count(){
    const [count, setCount] = useState(0)
    const useref = useRef(0)
    const handleIncrement = () => {
        setCount(count + 1)
        useref.current += 1
        console.log(`useref is ${useref.current}`)
        console.log(`count is ${count}`)
    }
    const handleDecrement = () => {
        setCount(count - 1)
        useref.current -= 1
        console.log(`useref is ${useref.current}`)
        console.log(`count is ${count}`)
    }
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={handleIncrement}>increment</button>
            <button onClick={handleDecrement}>decrement</button>
        </div>
    )
}

// უბრალოდ შევქმენი უსთეითი საწყისად 0 მერე შევქმენი ორი ცვლადი სადაც ყოველ დაჭერაზე ქაუნთს და იუსრეფს ერთი მოემატება 1 შემდეგ შევქმენი მეორე ცვალადი სადაც მეორე ბათონზე დაჭერისაც იგივე მოხდება ოღონდ მიმატების მაგივრად გამოაკლდება ამ ყველაფერს ასევე გამოტანს ალერტით და კონსოლით და h1 მიიღებს ქაუნთის მნიშვნელობას და შევქმენი ორი ბათონი იკრემენტი და დეკრემენტი სადაც ონქლიქში გადავცემთ ამ ცვლადებს. და კიდევ როსეაც ჩვენ ქაუნთით ვუშვებთ იმიტოა ჩამორჩენილი რომ იუსთეითი ყოველ გაშვებაზე ინახავს წინა მნიშვნელობას და იუს რეფი ეგრევე იღებს ქურენთის მნიშვნელობას