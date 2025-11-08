let container1 = document.getElementById("box-1-1")
let container2 = document.getElementById("box-1-2")
let container3 = document.getElementById("box-1-3")
let container4 = document.getElementById("box-2-1")
let container5 = document.getElementById("box-2-2")
let container6 = document.getElementById("box-2-3")
let container7 = document.getElementById("box-3-1")
let container8 = document.getElementById("box-3-2")
let container9 = document.getElementById("box-3-3")
let assign = true;
let turn = document.getElementById("xotrun")
let player1 = document.getElementById("Player-1")
player1.innerText=0
let player2 = document.getElementById("Player-2")
player2.innerText=0
// if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
function XO1(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
         if(container1.innerHTML=="" && assign){
        turn.innerHTML="O-TURN"
        container1.innerHTML="X"
        container1.style.color="aquamarine"
        assign=false;
    }
    else if(container1.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container1.style.color="gold"
        container1.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
        if(turn.innerHTML=="X-WON"){
        player1.innerText++
    }
    }
    else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
        if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
    else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
    }
}
function XO2(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if(container2.innerHTML=="" && assign){
        turn.innerHTML="O-TURN"
        container2.style.color="aquamarine"
        container2.innerHTML="X"
        assign = false;
    }
    else if(container2.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container2.style.color="gold"
        container2.innerHTML="O"
        assign = true
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
        if(turn.innerHTML="X-WON"){
        player1.innerText++
    }
}
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
}
}
function XO3(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container3.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container3.style.color="aquamarine"
        container3.innerHTML="X"
        assign=false;
    }
    else if(container3.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container3.style.color="gold"
        container3.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
        player1.innerText++
    }
    }

else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
}   
}
function XO4(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container4.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container4.style.color="aquamarine"
        container4.innerHTML="X"
        assign=false;
    }
    else if(container4.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container4.style.color="gold"
        container4.innerHTML="O"
        assign = true;
    }if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
        player1.innerText++
    }
    }
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"   
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
} 
}
function XO5(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container5.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container5.style.color="aquamarine"
        container5.innerHTML="X"
        assign=false;
    }
    else if(container5.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container5.style.color="gold"
        container5.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
            player1.innerText++
        }
        
    }
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
    }
}
function XO6(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container6.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container6.style.color="aquamarine"
        container6.innerHTML="X"
        assign=false;
    }
    else if(container6.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container6.style.color="gold"
        container6.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
       player1.innerText++
    }
    }
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
}   
}
function XO7(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container7.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container7.style.color="aquamarine"
        container7.innerHTML="X"
        assign=false;
    }
    else if(container7.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container7.style.color="gold"
        container7.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
        player1.innerText++
    }
        
    }
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
    }  
    else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
}
}
function XO8(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container8.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container8.style.color="aquamarine"
        container8.innerHTML="X"
        assign=false;
    }
    else if(container8.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container8.style.color="gold"
        container8.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
        player1.innerText++
    }
    }
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
}   
}
function XO9(){
    if(turn.innerHTML=="O-TURN" || turn.innerHTML=="X-TURN"){
    if((container9.innerHTML=="") && assign){
        turn.innerHTML="O-TURN"
        container9.style.color="aquamarine"
        container9.innerHTML="X"
        assign=false;
    }
    else if(container9.innerHTML=="" && !(assign)){
        turn.innerHTML="X-TURN"
        container9.style.color="gold"
        container9.innerHTML="O"
        assign = true;
    }
    if(container1.innerHTML=="X" && container2.innerHTML=="X" && container3.innerHTML=="X" || container4.innerHTML=="X" && container5.innerHTML=="X" && container6.innerHTML=="X" 
    || container7.innerHTML=="X" && container8.innerHTML=="X" && container9.innerHTML=="X" || container1.innerHTML=="X" && container5.innerHTML=="X" && container9.innerHTML=="X"
    || container3.innerHTML=="X"&& container5.innerHTML=="X" &&container7.innerHTML=="X" || container1.innerHTML=="X" && container4.innerHTML=="X" && container7.innerHTML=="X" 
    || container2.innerHTML=="X" && container5.innerHTML=="X" &&container8.innerHTML=="X"
    || container3.innerHTML=="X"&& container6.innerHTML=="X" &&container9.innerHTML=="X"){
        turn.style.color="aquamarine"
        turn.innerHTML="X-WON"
           if(turn.innerHTML="X-WON"){
        player1.innerText++
    }
    }
else if(container1.innerHTML=="O" && container2.innerHTML=="O" && container3.innerHTML=="O" || container4.innerHTML=="O" && container5.innerHTML=="O" && container6.innerHTML=="O" 
    || container7.innerHTML=="O" && container8.innerHTML=="O" && container9.innerHTML=="O" || container1.innerHTML=="O" && container5.innerHTML=="O" && container9.innerHTML=="O"
    || container3.innerHTML=="O"&& container5.innerHTML=="O" &&container7.innerHTML=="O" || container1.innerHTML=="O" && container4.innerHTML=="O" && container7.innerHTML=="O" 
    || container2.innerHTML=="O" && container5.innerHTML=="O" &&container8.innerHTML=="O"
    || container3.innerHTML=="O"&& container6.innerHTML=="O" &&container9.innerHTML=="O"){
    turn.style.color="gold"
        turn.innerHTML="O-WON"
           if(turn.innerHTML="O-WON"){
        player2.innerText++
    }
}
else if((container1.innerHTML=="X" || container1.innerHTML=="O")&&(container2.innerHTML=="X" || container2.innerHTML=="O") &&(container3.innerHTML=="X" || container3.innerHTML=="O")&&
            (container4.innerHTML=="X" || container4.innerHTML=="O")&&(container5.innerHTML=="X" || container5.innerHTML=="O") &&(container6.innerHTML=="X" || container6.innerHTML=="O")&&
            (container7.innerHTML=="X" || container7.innerHTML=="O")&&(container8.innerHTML=="X" || container8.innerHTML=="O") &&(container9.innerHTML=="X" || container9.innerHTML=="O")){
                turn.innerHTML="DRAW"
    }
}   
}
// }
function Restartt(){
    turn.innerHTML="X-TURN"
    turn.style.color="white"
    assign= true;
    container1.innerHTML=""
    container2.innerHTML=""
    container3.innerHTML=""
    container4.innerHTML=""
    container5.innerHTML=""
    container6.innerHTML=""
    container7.innerHTML=""
    container8.innerHTML=""
    container9.innerHTML=""
}
function Restart_Point(){
    player1.innerHTML=0
    player2.innerHTML=0
    turn.innerHTML="X-TURN"
    turn.style.color="white"
    assign= true;
    container1.innerHTML=""
    container2.innerHTML=""
    container3.innerHTML=""
    container4.innerHTML=""
    container5.innerHTML=""
    container6.innerHTML=""
    container7.innerHTML=""
    container8.innerHTML=""
    container9.innerHTML=""
}