const evt = () => {
  console.log(event.currentTarget.id);
};

//to print
let display = document.querySelector("#print");
display.addEventListener("click", evt);
display.addEventListener("click", () => {
  let value = prompt("What to print?");
  document.querySelector("#output").innerText = value;
});

//setting variable
let variable = document.querySelector("#variable");
variable.addEventListener("click", evt);
variable.addEventListener("click", () => {
  let variable = prompt("What to print?");
});

//if
let cond1 = document.querySelector("#if");
cond1.addEventListener("click", evt);

//else
let cond2 = document.querySelector("#else");
cond2.addEventListener("click", evt);

//elif
let cond3 = document.querySelector("#elif");
cond3.addEventListener("click", evt);

//for loop
let fLoop = document.querySelector("#for");
fLoop.addEventListener("click", evt);

//while loop
let wLoop = document.querySelector("#while");
wLoop.addEventListener("click", evt);

//function creation
let func = document.querySelector("#function");
func.addEventListener("click", evt);

//object making
let object = document.querySelector("#object");
object.addEventListener("click", evt);
