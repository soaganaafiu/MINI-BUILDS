const password = document.getElementById("password");
const btn = document.getElementById("btn");



btn.onclick = function(){

    if(password.type === "password"){
        password.type = "text";
        btn.textContent = "Hide";
    }

    else{
        password.type = "password";
        btn.textContent = "Show";
    }
}