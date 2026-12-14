const button = document.getElementById("colorChangeBtn");
const body = document.querySelector("body");
const name = document.getElementById("codeName")




button.onclick = function(){

    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);

    body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    name.textContent = `rgb(${r}, ${g}, ${b})`;
}