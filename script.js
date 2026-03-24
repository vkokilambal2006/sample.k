var time = 60;

var timer = setInterval(function(){

time--;

document.getElementById("timer").innerHTML = "Time Left: " + time;

if(time <= 0){
clearInterval(timer);
submitQuiz();
}

},1000);


function submitQuiz(){

clearInterval(timer);

var score = 0;

var answers = {
q1:"a",
q2:"b",
q3:"c"
};

var form = document.forms["quizForm"];

for(var q in answers){

var userAnswer = form[q].value;

if(userAnswer == answers[q]){
score++;
}

}

document.getElementById("result").innerHTML =
"Your Score: " + score + " / 3";

}