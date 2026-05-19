let currentUser = "";

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function register(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "" || password === ""){
        alert("Please Fill All Fields");
        return;
    }

    localStorage.setItem("username", username);

    localStorage.setItem("password", password);

    alert("Registration Successful");
}

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    let savedUser =
    localStorage.getItem("username");

    let savedPass =
    localStorage.getItem("password");

    if(username === savedUser &&
       password === savedPass){

        currentUser = username;

        document.getElementById("authSection")
        .style.display = "none";

        document.getElementById("taskSection")
        .style.display = "block";

        document.getElementById("userDisplay")
        .innerText = username;

        displayTasks();

    }else{
        alert("Invalid Login");
    }
}

function logout(){

    document.getElementById("authSection")
    .style.display = "block";

    document.getElementById("taskSection")
    .style.display = "none";
}

function addTask(){

    let taskText =
    document.getElementById("taskInput").value;

    let dueDate =
    document.getElementById("dueDate").value;

    let priority =
    document.getElementById("priority").value;

    let status =
    document.getElementById("taskStatus").value;

    if(taskText === ""){
        alert("Enter Task");
        return;
    }

    let task = {

        id: Date.now(),

        text: taskText,

        dueDate: dueDate,

        priority: priority,

        status: status
    };

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    clearFields();

    displayTasks();
}

function clearFields(){

    document.getElementById("taskInput").value = "";

    document.getElementById("dueDate").value = "";

    document.getElementById("priority").value = "Low";

    document.getElementById("taskStatus").value = "Pending";
}

function displayTasks(filteredTasks = tasks){

    let taskList =
    document.getElementById("taskList");

    taskList.innerHTML = "";

    let completedCount = 0;

    filteredTasks.forEach(task => {

        if(task.status === "Completed"){
            completedCount++;
        }

        let li = document.createElement("li");

        if(task.status === "Completed"){
            li.classList.add("completed-task");
        }

        let priorityClass = "";

        if(task.priority === "High"){
            priorityClass = "priority-high";
        }

        if(task.priority === "Medium"){
            priorityClass = "priority-medium";
        }

        if(task.priority === "Low"){
            priorityClass = "priority-low";
        }

        li.innerHTML = `

        <div class="task-header">

            <div>

                <h3>${task.text}</h3>

                <p>
                    Due Date:
                    ${task.dueDate || "No Date"}
                </p>

                <p class="${priorityClass}">
                    Priority:
                    ${task.priority}
                </p>

                <p class="status">
                    Status:
                    ${task.status}
                </p>

            </div>

        </div>

        <div class="task-buttons">

            <button class="complete-btn"
            onclick="completeTask(${task.id})">

            Complete

            </button>

            <button class="edit-btn"
            onclick="editTask(${task.id})">

            Edit

            </button>

            <button class="delete-btn"
            onclick="deleteTask(${task.id})">

            Delete

            </button>

        </div>
        `;

        taskList.appendChild(li);
    });

    document.getElementById("totalTasks")
    .innerText = filteredTasks.length;

    document.getElementById("completedTasks")
    .innerText = completedCount;
}

function completeTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){
            task.status = "Completed";
        }

        return task;
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

function editTask(id){

    let newTask =
    prompt("Edit Task Name");

    if(newTask === null || newTask === ""){
        return;
    }

    tasks = tasks.map(task => {

        if(task.id === id){
            task.text = newTask;
        }

        return task;
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

function deleteTask(id){

    tasks = tasks.filter(task =>
        task.id !== id
    );

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

function filterTasks(){

    let filterValue =
    document.getElementById("filterStatus").value;

    if(filterValue === "All"){
        displayTasks(tasks);
        return;
    }

    let filteredTasks =
    tasks.filter(task =>
        task.status === filterValue
    );

    displayTasks(filteredTasks);
}

function searchTask(){

    let searchValue =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let searchedTasks =
    tasks.filter(task =>
        task.text.toLowerCase()
        .includes(searchValue)
    );

    displayTasks(searchedTasks);
}