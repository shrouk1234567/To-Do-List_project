let btn =document.getElementById("btn_add");
let input =document.querySelector("#input_task");
let tasks=document.querySelector(".tasks");

let tasklist= JSON.parse(localStorage.getItem("task_list")) ||[];
function addTasks(){

let task=input.value;
if(task==""){
    alert("please enter task");
    return;
}
tasklist.push({
    text: task,
    completed: false
});
input.value="";
saveToLoclstorage();
displayTasks();
}

function displayTasks(){
    tasks.innerHTML=" ";
    tasklist.forEach(function(task,index){
 
tasks.innerHTML +=`

    <div class="task">
      <p class="name ${task.completed ? "done-task" : ""}">
    ${task.text}
</p>
        <div class="btns">
            <button class="done" onclick="toggleDone(${index})"><img src="images/check (1).png" alt=""></button>
            <button class="delete" onclick="deleteTask(${index})"><img src="images/delete (1).png"></button>
           
        </div>
    </div>
`

});
}
function toggleDone(index){
    tasklist[index].completed = !tasklist[index].completed;

    displayTasks();
    saveToLoclstorage();

    let allDoneBtns = document.querySelectorAll(".done");

    if(tasklist[index].completed){
        allDoneBtns[index].classList.add("active");
    } else {
        allDoneBtns[index].classList.remove("active");
    }
}
function deleteTask(index) {
    tasklist.splice(index,1);
    saveToLoclstorage();
    displayTasks();
    
} 

function saveToLoclstorage(){
    localStorage.setItem("task_list",JSON.stringify(tasklist));
    
}

btn.addEventListener("click",addTasks);

window.onload = function () {
    let storedTasks = localStorage.getItem("task_list");

    if (storedTasks) {
        tasklist = JSON.parse(storedTasks);
        displayTasks();
    }
};

// dark mode
document.getElementById("toggleMode").onclick=function(){
    document.body.classList.toggle("dark");
};

// enter
input.addEventListener("keypress",e=>{
    if(e.key==="Enter") addTasks();
});
