import { create } from "./create.js"
import { renderTodos } from "./renderTodos.js"
import { renderProjects } from "./renderProject.js";

const todoDialog = document.querySelector("#todo-dialog");
const todoForm = document.querySelector("#todo-form");
const addProjectOptions = document.querySelector("#todo-project-select");
const submitTodo = document.querySelector("#submit-todo");


export function showTodoDialog(projects, update=false, name, todoId){
    submitTodo.dataset.update = update
    submitTodo.dataset.project = name;
    submitTodo.dataset.todoId = todoId;
    todoDialog.showModal();
    addProjectOptions.textContent = "";
    for(let i=0; i<projects.length; i++){
        const option = create("option", "", "", projects[i].name);
        option.value = projects[i].name;
        addProjectOptions.append(option);
    }
}

export function closeTodoDialog(){
    todoDialog.close();
    todoForm.reset();
}

export function addTodoFunction(projects, update, projectToUpdate, todoId){
    const formData = new FormData(todoForm);
    const data = Object.fromEntries(formData);
    console.log(todoId)
    const project = projects.find(project => project.name === data.project);
    const projectIndex = projects.findIndex(project => project.name === projectToUpdate);

    if(update === "true"){
        if(project.name === projectToUpdate){
            const todoIndex = projects[projectIndex]["todos"].findIndex(todo => todo.id === todoId);
            console.log(todoIndex);
            const todo = {
                id: todoId,
                title: data.title,
                description: data.description,
                dueDate: data.dueDate,
                priority: data.priority,
                project: data.project,
            }
            projects[projectIndex]["todos"][todoIndex] = todo;
            localStorage.setItem("projects", JSON.stringify(projects));
        }else {
            projects[projectIndex]["todos"] = projects[projectIndex]["todos"].filter(todo => todoId !== todo.id)
            localStorage.setItem("projects", JSON.stringify(projects));
        }
    }else{
        project.todos.push({
            id: crypto.randomUUID(),
            title: data.title,
            description: data.description,
            dueDate: data.dueDate,
            priority: data.priority,
            project: data.project,
        })
        localStorage.setItem("projects", JSON.stringify(projects));
    }

    projects.forEach(p => p.active = false);
    project.active = true;
    

    todoForm.reset();
    todoDialog.close();

    renderTodos(project);
    renderProjects(projects)
}