import { showTodoDialog } from "./addTodo.js";

const todoForm = document.querySelector("#todo-form");

export function updateTodo(e, projects){

    const project  = projects.find(project => project.id === e.target.dataset.projectId)
    const todo = project["todos"].find(todo => todo.id === e.target.dataset.id)
    
    populateForm(todoForm, todo);
    console.log(projects)

    showTodoDialog(projects, true, project.name, todo.id);
}

function populateForm(form, data){
    Object.entries(data).forEach(([key, value]) => {
        const field = form.elements[key];
        if(field){
            field.value = value;
        }
    });
}

