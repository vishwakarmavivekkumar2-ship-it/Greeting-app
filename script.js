document.getElementById("greetBtn").addEventListener("click", greetUser);

function greetUser(){

let name = document.getElementById("name").value.trim();

if(name === ""){
document.getElementById("message").innerText = "Please enter your name";
return;
}

let hour = new Date().getHours();
let greeting = "";

if(hour >= 5 && hour < 12){
greeting = "Good Morning";
}
else if(hour >= 12 && hour < 17){
greeting = "Good Afternoon";
}
else if(hour >= 17 && hour < 21){
greeting = "Good Evening";
}
else{
greeting = "Good Night";
}

document.getElementById("message").innerText = greeting + ", " + name + " 👋";
}