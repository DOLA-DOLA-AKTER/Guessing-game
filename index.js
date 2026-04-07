let heading = document.querySelector(".heading")

let box = document.querySelector(".box")
let firstInput = document.querySelector(".firstInput")
let Firstbtn = document.querySelector(".Firstbtn")

let box1 = document.querySelector(".box1")
let secondInput = document.querySelector(".secondInput")
let secondtbtn = document.querySelector(".secondtbtn")

let box2 = document.querySelector(".box2")
let ThirdInput = document.querySelector(".ThirdInput")
let Thirdtbtn = document.querySelector(".Thirdtbtn")

let box3 = document.querySelector(".box3")
let FourInput = document.querySelector(".FourInput")
let Fourbtn = document.querySelector(".Fourbtn")

let winner = document.querySelector(".winner")
let winner_info = document.querySelector(".winner_info")


// First Input Value name
Firstbtn.addEventListener("click", () => {
    if(firstInput.value == ""){
        heading.style.color = 'red';
        heading.textContent = "Please enter your name."
    }else{
        heading.style.color = 'green';
        heading.innerHTML = `Welcome Player One, ${firstInput.value}`;
        box.style.display = 'none'
        box1.style.display = 'block'
    }
})

// Second Input Value number
secondtbtn.addEventListener("click", () => {
    if(secondInput.value == ""){
        heading.style.color = 'red';
        heading.textContent = "Please enter a number."
    }else{
        if(secondInput.value > 10 || secondInput.value < 1){
            heading.style.color = 'red';
            heading.textContent = "Please enter number between 1 to 10."
        }else{
            heading.style.color = 'blue';
            heading.innerHTML = "Welcome player two, please enter your name" ;
            box1.style.display = 'none'
            box2.style.display = 'block'
        }
    }
})

// Third Input Value name
Thirdtbtn.addEventListener("click", () => {
    if(ThirdInput.value == ''){
        heading.style.color = 'red';
        heading.textContent = "Player two, Please enter your name."
    }else{
        heading.style.color = 'orange';
        heading.innerHTML = `Welcome Player Two, ${ThirdInput.value}`;
        box2.style.display = 'none'
        box3.style.display = 'block'
    }
})

// Four Input Value number

let count = 5;

Fourbtn.addEventListener("click", () => {

    if(FourInput.value == ""){
        heading.style.color = 'red';
        heading.textContent = "Player two, Please enter a number."
    }else{
        if(FourInput.value > 10 || FourInput.value < 1){
            heading.style.color = 'red';
            heading.textContent = "Please enter number between 1 to 10."
            FourInput.value = ""
        }else{
            if(secondInput.value === FourInput.value){
                heading.textContent = ""
                box3.style.display = 'none'
                winner.style.display = 'block'
                winner.style.color = 'lime';
                winner_info.innerHTML = `Congratulations, player two ${ThirdInput.value} you win, the correct number is ${secondInput.value}`
            } else {
                count--;

                if(count == 0){
                    heading.textContent = ""
                    box3.style.display = 'none'
                    winner.style.display = 'block'
                    winner.style.color = 'red';
                    winner_info.innerHTML = `Sorry, player two ${ThirdInput.value} you lose, the correct number is ${secondInput.value}`
                }else{
                    FourInput.value = ""
                    heading.style.color = 'red';
                    heading.textContent = `Wrong guess, you have ${count} more attempts.`
                }
            }
        }
    }
})
