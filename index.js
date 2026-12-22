const myButton = document.getElementById("mybutton");
const myLabel = document.getElementById("mylabel");
myButton.onclick = function(){
let user=Math.floor(Math.random()*6)+1;
document.getElementById("mylabel").textContent = user;
}
