const inputBox = document.getElementById("words");
const counter = document.getElementById("counter");

inputBox.oninput = function() {
    let count = inputBox.value.length;

    counter.innerText = count + "/200";
};