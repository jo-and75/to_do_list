//index.js
import "./styles.css";
import {closeForm, displayForm, hideForm, submitForm, createTask, addProj,dialog,submitProj,createProjBtn,closeProj,taskForm,projForm} from "./form.js";  
import {createTodo,editModeOn,removedTask,reAddTask} from "./todos.js";

addProj.addEventListener('click',function(){ 
    displayForm(dialogProj);
})

submitProj.addEventListener('click',function(event){ 
    event.preventDefault();
    createProjBtn(); //what is this
    projForm.reset();
    hideForm(dialogProj);
})

createTask.addEventListener('click',function(){ 
    displayForm(dialog);
})

submitForm.addEventListener('click',function(event){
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




