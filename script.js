var timer = 10;
var hitval;
var score = 0;

function startTimer(){
    var timerinvl = setInterval(function(){
        if(timer>0){
            timer--;
            document.querySelector("#timerval").textContent = timer;
        }
        else{
            clearInterval(timerinvl);
            document.querySelector("#pbtm").innerHTML = `<h2>Game Over Your final score is ${score}</h2>`;
        };

    }, 1000);

}

function makeBubble(){
    clutter = "";
    for(i=1; i<=65; i++){
        var rn = Math.floor(Math.random()*10);
        clutter += `<div class="bubble">${rn}</div>`;
    };
    
    document.querySelector("#pbtm").innerHTML = clutter;
}

function generateRandomHit(){
    hitval = Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent = hitval;
}

function generateScore(){
    score +=10
    document.querySelector("#Scoreval").textContent = score;
}

document.querySelector("#pbtm").addEventListener("click",function(dets){
   var clickedval = Number(dets.target.textContent);
   console.log(clickedval);
   console.log(hitval);
   if(clickedval==hitval){
       generateScore();
       generateRandomHit();
       makeBubble();
       timer+=3;
   }
 });


makeBubble();
generateRandomHit();
startTimer();

console.log(document);