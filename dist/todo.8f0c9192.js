window.addEventListener("DOMContentLoaded", ()=>{
    const form = document.querySelector("#form");
    console.log(uuid.v4());
    form.addEventListener("submit", (e)=>{
        e.preventDefault();
        const payload = {
            id: uuid.v4(),
            task: e.target.task.value,
            isCompleted: false
        };
        console.log(payload);
        console.log(e.target.task.value);
    });
});

//# sourceMappingURL=todo.8f0c9192.js.map
