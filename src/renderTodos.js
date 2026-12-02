import { create } from "./create.js"
const tbody = document.querySelector("#tbody");
const projectName = document.querySelector("#project-name");

export function renderTodos(project, projects){    
    tbody.textContent = "";
    projectName.textContent = project.name;
    for(let i=0; i<project["todos"].length; i++){
        const projectTodo = project["todos"][i];
        const tr = create("tr");

        const sn = create("th", "", "", i+1); 
        const todo = create("th", "", "", projectTodo.title);
        const description = create("th", "", "", projectTodo.description)
        const dueDate = create("th", "", "", projectTodo.dueDate)
        const priority = create("th", "", "", projectTodo.priority)
        const update = create("th","", "update")
        const del = create("th", "", "del")

        const updateBtn = create("button", "todoUpdateBtn", "todoUpdateBtn", "Update");
        const delBtn = create("button", "todoDeleteBtn", "todoDeleteBtn", "Delete");
        delBtn.dataset.id = projectTodo.id;
        updateBtn.dataset.id = projectTodo.id;
        delBtn.dataset.projectId = project.id;
        updateBtn.dataset.projectId = project.id;
        update.append(updateBtn);
        del.append(delBtn);

        tr.append(sn, todo, description, dueDate, priority, update, del)
        tbody.append(tr);
        
    }

   
    
}

/*
    <th>S.N</th>
    <th>Todo</th>
    <th>Description</th>
    <th>Due Date</th>
    <th>Priority</th>
    <th>Update</th>
    <th>Delete</th>
*/