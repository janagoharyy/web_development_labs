const button=document.querySelector("#Addbutton");
const input=document.querySelector("#input");
const tasksDiv=document.querySelector("#tasks");
const tasks=[]; //empty array for tasks

button.addEventListener("click",()=>{
    const taskText=input.value.trim(); //to empty the spaces
    if (taskText !== "") {
    tasks.push(taskText); //add text
    render();
    input.value = ""; // clear after adding
    }
});

function render() {
    tasksDiv.innerHTML = ""; // Clear old tasks

    for (let i = 0; i < tasks.length; i++) {
        const p = document.createElement("p");
        p.textContent = tasks[i];
        tasksDiv.appendChild(p);
    }
}