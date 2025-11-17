import {v4 as uuidv4} from "uuid"

window.addEventListener("DOMContentLoaded", () =>{
    const form = document.querySelector("#form");
    const taskList = document.querySelector("#tasks-list")
    const completedTasks = document.querySelector("#completed-tasks");
    const allTasks = document.querySelector("#all-tasks");
   
    
    const lastFiveTasks = [];
    form.addEventListener("submit", (e) =>{
        e.preventDefault();
            if(e.target.task.value !="" && e.target.task.value.length > 3){

                const payload = {
                    id: uuidv4(),
                    task: e.target.task.value,
                    isCompleted:false
                }
                
                
        
                fetch("http://localhost:1111/tasks", {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify(payload),
                })
                .then(response => response.json())
                .then(response => lastFiveTasks.push(response))
                .then(() => {
                    localStorage.setItem("task", JSON.stringify(lastFiveTasks.slice(-5)))
                })
                
                .then(() => getTasks())
                .catch(error => console.error("Error:", error))

                .finally( () => e.target.reset());
                    setTimeout(() => {
                        console.log(lastFiveTasks)
                    },2000)
                console.log(payload)
                console.log(e.target.task.value);
                
            } else{
                alert("Please fill the field")
            }
        })
    

    function getTasks(){
        taskList.innerHTML = "";
        fetch("http://localhost:1111/tasks/")
        .then(response => response.json())
        .then(data => {
            data.forEach(({id,task, isCompleted}) => {
                taskList.innerHTML += `
                <div class="tasks-list__item">
                    <label>
                        <input type="checkbox" ${isCompleted ? "checked" : ""} data-id="${id}">
                        <h3>${task}</h3>
                    </label>
                    <button class="remove" data-id=${id}>Remove</button>
                </div>
                `
            })
            
            document.querySelectorAll("input[type='checkbox']").forEach(item => { 
                item.addEventListener("change", (e) =>{
                    const id = e.target.dataset.id
                    console.log(id)
                    fetch(`http://localhost:1111/tasks/${id}`, {
                        method: "PATCH",
                        headers: {
                            "Content-type": "application/json",
                        },
                        body: JSON.stringify({isCompleted: e.target.checked})
                    })
                    .then(() => getTasks())
                    .catch(error => console.error("Error:", error))
                    
                })
            });
            document.querySelectorAll(".remove").forEach(item => {
                item.addEventListener("click", (e) =>{
                    const id = e.target.dataset.id;

                    fetch(`http://localhost:1111/tasks/${id}`, {
                        method: "DELETE",
                       
                    })
                    .then(() => getTasks())
                    .catch(error => console.error("Error:", error))
                })
            });
            allTasks.textContent = data.length;
            completedTasks.textContent = data.filter(task => task.isCompleted).length
        })
        .catch( () => {
            
            const lastFiveLocalStorage = JSON.parse(localStorage.getItem("task"))
            lastFiveLocalStorage.forEach(({id,task,isCompleted}) => {
                taskList.innerHTML += `
                <div class="tasks-list__item">
                    <label>
                        <input type="checkbox" disabled ${isCompleted ? "checked" : ""} data-id="${id}">
                        <h3>${task}</h3>
                    </label>
                    <button class="remove" data-id=${id}>Remove</button>
                </div>
                `
            })  
        })        
    }

    getTasks()
}); 





