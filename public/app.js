async function loadTasks(){

const response = await fetch("/api/tasks");

const tasks = await response.json();

const taskList = document.getElementById("taskList");

taskList.innerHTML = "";

tasks.forEach(task => {

const li = document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML = `
<span onclick="toggleTask('${task.id}')">${task.title}</span>
<button onclick="deleteTask('${task.id}')">Delete</button>
`;

taskList.appendChild(li);

});
}

async function addTask(){

const input = document.getElementById("taskInput");

const title = input.value;

if(!title) return;

await fetch("/api/tasks",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({title})
});

input.value="";

loadTasks();
}

async function toggleTask(id){

await fetch(`/api/tasks/${id}`,{
method:"PUT"
});

loadTasks();
}

async function deleteTask(id){

await fetch(`/api/tasks/${id}`,{
method:"DELETE"
});

loadTasks();
}

loadTasks();