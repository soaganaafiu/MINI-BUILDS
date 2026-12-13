const number = document.getElementById('number');
const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const reset = document.getElementById("resetbtn");


const newText = document.createElement("p");
const container = document.querySelector(".container");


let count = 0;

if (count == 0){
    number.style.color = "#868686";
}
else{
    number.style.color = "#000000"
}


increment.onclick = function(){
    if (count == 0){
        number.style.color = "#868686";
    }
    else{
        number.style.color = "#000000"
    }
    count++;
    newText.remove()
    number.innerText = count;
}

decrement.onclick = function(){
    if (count == 0){
        number.style.color = "#868686";
        newText.textContent = "You can't go below 0";
        container.appendChild(newText);
    }
    else{
        number.style.color = "#000000"
        count--;
    }

    number.innerText = count;
    
}

reset.onclick = function(){
    count = 0;

    if (count == 0){
        number.style.color = "#868686";
    }
    else{
        number.style.color = "#000000"
    }
    newText.remove()
    number.innerText = count;
}