const inputBox = document.getElementById("words");
const counter = document.getElementById("counter");
const wordsLeft = document.getElementById("words-left");

inputBox.value = "";

inputBox.oninput = function() {

    let count = inputBox.value.length;

    counter.innerText = count + "/200";

    wordsLeft.textContent =`${200 - count} characters left`;
};