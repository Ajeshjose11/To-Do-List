function addTask() {
    let task = taskInput.value;
    console.log(task);

    if (task == "") {
        alert("Please fill the form!!");
    } else {
        let li = document.createElement('li');
        li.className = "flex items-center justify-between border rounded-xl px-4 py-2";

        li.innerHTML = `
            <div class="flex items-center gap-2">
                <img src="https://cdn-icons-png.flaticon.com/512/190/190411.png" 
                     alt="validation icon" class="w-5 h-5"/>
                <span class="task-text">${task}</span>
            </div>
            <div class="flex items-center gap-3">
                <button onclick="editTask(this)" class="text-blue-600">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button onclick="deleteTask(this)" class="text-red-600">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;


        taskList.appendChild(li);
        taskInput.value = "";
    }
}

function editTask(button) {
    let li = button.parentNode.parentNode;

    let taskDiv = li.childNodes[1]; 
    let span = taskDiv.childNodes[3]; 

    let currentText = span.textContent;
    let newText = prompt("Enter Text:", currentText);

    if (newText) {
        span.textContent = newText;
    }
}


function deleteTask(button) {
    console.log(button);
    console.log(button.closest.li);
    let li = button.closest("li");
    li.remove();
}

// function editTask(button) {
//     let span = button.closest("li").querySelector(".task-text");
//     let newTask = prompt("Edit your task:", span.textContent);
//     if (newTask !== null && newTask.trim() !== "") {
//         span.textContent = newTask;
//     }
// }

