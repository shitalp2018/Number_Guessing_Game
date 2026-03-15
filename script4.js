let number=Math.floor(Math.random()*100)+1;

function check(){

let guess=document.getElementById("guess").value;
let msg=document.getElementById("message");

if(guess==number)
msg.innerHTML="Correct!";

else if(guess>number)
msg.innerHTML="Too High";

else
msg.innerHTML="Too Low";

}