let number = Math.floor(Math.random() * 100)+1;
let score = 0;
document.getElementById("number").innerText = number;
const scoreEl = document.getElementById("score");



document.getElementById("even").addEventListener("click", function(){
    checkAnswer("even");
})
document.getElementById("odd").addEventListener("click", function(){
    checkAnswer("odd");
})

function checkAnswer(choice){
    let result = document.getElementById("result");

    if(number % 2 === 0 && choice ==="even"){
        result.innerText = "Correct!";
        score++;
        scoreEl.innerText = "Score: " + score;
    }
    else if(number % 2 !==0 && choice === "odd"){
        result.innerText = "Correct!";
        score++;
        scoreEl.innerText = "Score: " + score;
    }
    else{
        result.innerText = "Wrong!"
        score =0;
        scoreEl.innerText = "Score: " + score;
    }

    setTimeout(()=>{
        number = Math.floor(Math.random()*100)+1;
        document.getElementById("number").innerText = number;
        result.innerText = "";
    },1500);
}

