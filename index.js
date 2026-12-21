const decreasebtn = document.getElementById("decreasebtn");
const increasebtn = document.getElementById("increasebtn");
const resizebtn = document.getElementById("resizebtn");
const countlabel = document.getElementById("countlabel");
let count =0;
increasebtn.onclick = function(){
    count++;
    countlabel.textContent= count;
}

decreasebtn.onclick = function(){
    count--;
    countlabel.textContent=count;
}
resizebtn.onclick = function(){
    count=0;
    countlabel.textContent=count;
}