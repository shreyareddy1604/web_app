const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let count = 0;

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function updateCount(){
    taskCount.textContent = taskList.children.length;
}

function addTask(){

    let text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.className = "task";

    li.innerHTML = `
        <span>${text}</span>
        <div class="actions">
            <button class="complete-btn">
                <i class="fa-solid fa-check"></i>
            </button>
            <button class="delete-btn">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;

    li.querySelector(".complete-btn").addEventListener("click",()=>{
        li.classList.toggle("completed");
    });

    li.querySelector(".delete-btn").addEventListener("click",()=>{
        li.remove();
        updateCount();
    });

    taskList.appendChild(li);

    taskInput.value = "";
    updateCount();
}