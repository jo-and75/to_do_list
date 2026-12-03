//index.js
import "./styles.css";
import {closeForm, displayForm, hideForm, submitForm, createTask, addProj,dialog,createProjBtn,closeProj,taskForm,projForm} from "./form.js";  
import {createTodo,editModeOn,removedTask,reAddTask} from "./todos.js";

const isFormOpen = function(form) {
    return form.style.display === "grid";
}

addProj.addEventListener('click',function(){ 
    if (!isFormOpen(dialog)) {
        displayForm(dialogProj);
    }
})

projForm.addEventListener('submit',function(event){ 
    event.preventDefault();
    createProjBtn(); //what is this
    projForm.reset();
    hideForm(dialogProj);
})

createTask.addEventListener('click',function(){ 
     if (!isFormOpen(dialogProj)) {
        displayForm(dialog);
    }
})

taskForm.addEventListener('submit',function(event){
    event.preventDefault();  
    createTodo();
    taskForm.reset();
    hideForm(dialog);

}) 

closeForm.addEventListener('click',function(){ 
    if (editModeOn == true){  
        reAddTask(removedTask);
        createTodo();
    }
    taskForm.reset()
    hideForm(dialog);
}) 

closeProj.addEventListener('click',function(){ 
    projForm.reset();
    hideForm(dialogProj);
})




