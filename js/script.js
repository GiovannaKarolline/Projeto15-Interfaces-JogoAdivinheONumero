const input = document.querySelector("input"), guess = document.querySelector(".guess"), checkButton = document.querySelector("button"), remainChances = document.querySelector(".chances"), chancesLabel = document.querySelector(".chancesLabel");

input.focus();

let randomNum = Math.floor(Math.random()*100);
chance = 10;
checkButton.addEventListener("click", ()=>{
    chance--;
    let inputValue = input.value;

    if(chance<0 || checkButton.textContent=="Jogar novamente"){
        window.location.reload();
        return 0;
    }

    if(inputValue == randomNum){
        [guess.textContent] = ["Parabéns! Você descobriu o número secreto!"];
        [checkButton.textContent, guess.style.color] = ["Jogar novamente", "#1cab00"];
        [remainChances.textContent, chancesLabel.textContent] = ['', "Você acertou!"];
        
    }else if(inputValue > randomNum && inputValue <= 100){
        [guess.textContent, remainChances.textContent] = ["Seu número está acima do número secreto.", chance];
        guess.style.color = "#333333";
    }else if(inputValue < randomNum && inputValue > 0){
        [guess.textContent, remainChances.textContent] = ["Seu número está abaixo do número secreto.", chance];
        guess.style.color = "#333333";
    }else{
        [guess.textContent, remainChances.textContent] = ["Chute inválido", chance]
        guess.style.color = "#de0611";
    }

    if(chance==0){
        [checkButton.textContent, input.disabled, inputValue] = ["Tente novamente", true, ""];
        [guess.textContent, guess.style.color] = ["Você não descobriu o número secreto!", "#de0611"];
    }
})