import { renderTodos } from "./renderTodos.js";
import { renderProjects } from "./renderProject.js";

const deleteConfirmationDialog = document.querySelector("#deleteConfirmationDialog");

export function deleteTodo(e, projects){

    const projectIndex = projects.findIndex(project => project.id === e.target.dataset.projectId)

    const project = projects.find(project => project.id === e.target.dataset.projectId)

    projects[projectIndex]["todos"] = projects[projectIndex]["todos"].filter(todo => todo.id !== e.target.dataset.id);
    localStorage.setItem("projects", JSON.stringify(projects));

    deleteConfirmationDialog.close();

    renderTodos(project);
    renderProjects(projects);
    
    // console.log(e.target.dataset.projectId);
    // console.log(e.target.dataset.id);
}