import { showDialog, closeDialog, addProjects } from "./addProject.js";
import { renderProjects } from "./renderProject.js";
import { showTodoDialog, closeTodoDialog, addTodoFunction } from "./addTodo.js"
import { renderTodos } from "./renderTodos.js"
import { deleteTodoDialog } from "./deleteTodoDialog.js";
import { deleteTodo } from "./deleteTodoFunc.js";

const newProjectBtn = document.querySelector("#new-project-btn");
const closeProjectDialogBtn = document.querySelector("#cancel-project");
const projectForm = document.querySelector("#project-form");

const projectList = document.querySelector("#project-list");
const addTodo = document.querySelector("#add-todo");
const todoDialog = document.querySelector("#todo-dialog");
// const todoDeleteBtn = document.querySelector("#todoDeleteBtn");
const tbody = document.querySelector("#tbody");
const deleteConfirmationDialog = document.querySelector("#deleteConfirmationDialog");

let projects = JSON.parse(localStorage.getItem("projects")) ?? [];

export function loadHome() {

    projects.forEach(project => project.active = false);
    localStorage.setItem("projects", JSON.stringify(projects));

    renderProjects(projects)
    
    newProjectBtn.addEventListener("click", () => {
        showDialog();
    });

    closeProjectDialogBtn.addEventListener("click", () => {
        closeDialog();
    });

    projectForm.addEventListener("submit", () => {
        addProjects(projects);
    })

    addTodo.addEventListener("click", ()=>{
        showTodoDialog(projects)
    })

    projectList.addEventListener("click", (e) => {
        const li = e.target.closest("li");
        const list = li.parentElement;
        const allList = list ? [...list.children]:[];
        
        allList.forEach(li => li.dataset.active = "false");
    
        li.dataset.active = "true";
        allList.forEach(li => li.dataset.active === "true"  ? li.classList.add("active"): li.classList.remove("active"));
        const project = projects.find(project => project.id === e.target.closest("li").dataset.projectId);

        renderTodos(project, projects);
    })

    todoDialog.addEventListener("click", (e) => {
        if(e.target.id === "cancel-todo"){
            closeTodoDialog();
        } else if(e.target.id === "submit-todo"){
            e.preventDefault();
            addTodoFunction(projects);
        }
    })

    // todoDeleteBtn.addEventListener("click", () => {
    //     deleteConfirmationDialog.showModal();
    // })

    tbody.addEventListener("click", (e)=> {
        if(e.target.id === "todoDeleteBtn"){
            deleteTodoDialog(e.target);
        }
    })

    deleteConfirmationDialog.addEventListener("click", (e) => {
        if(e.target.id === "cancel-todo-delete-btn"){
            deleteConfirmationDialog.close();
        }else if(e.target.id = "delete-todo-confirm-btn"){
            deleteTodo(e, projects);
        }
    })
}   