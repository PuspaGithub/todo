import { create } from "./create.js";

const deleteConfirmationDialog = document.querySelector("#deleteConfirmationDialog");

export function deleteTodoDialog(e){

    deleteConfirmationDialog.textContent = "";
    const h1 = create("h1");
    h1.textContent = "Are you sure you want to delete?"

    const deleteTodoConfirmBtn = create("button", "", "delete-todo-confirm-btn", "Delete");
    const cancel = create("button", "", "cancel-todo-delete-btn", "Cancel");

    deleteTodoConfirmBtn.dataset.id = e.dataset.id;
    deleteTodoConfirmBtn.dataset.projectId = e.dataset.projectId;

    deleteConfirmationDialog.append(h1, deleteTodoConfirmBtn, cancel);

    deleteConfirmationDialog.showModal();
    
}