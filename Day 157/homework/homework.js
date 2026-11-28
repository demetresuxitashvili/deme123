const btn1 = document.getElementById("btn1")
const btn2 = document.getElementById("btn2")
const p1 = document.getElementById("p1")
let count = 0

function updateTemp(){
    if(count === 0){
        document.body.style.background = "cyan"
    }
    else if(count < 0){
        document.body.style.background = "cyan"
    }
    else if(count >= 10 && count <= 30){
        document.body.style.background = "green"
    }
    else if(count > 30){
        document.body.style.background = "orange"
    }       
    localStorage.setItem("count", count)
}


btn1.addEventListener("click", () => {
    count += 1
    p1.textContent = count
    console.log(count)
    updateTemp()
})

btn2.addEventListener("click", () => {
    count -= 1
    p1.textContent = count
    console.log(count)
    updateTemp()
})

updateTemp()