//index.js
import "./styles.css";
import {closeForm, displayForm, hideForm, submitForm, createTask, addProj,dialog,submitProj,createProjBtn} from "./form.js";  
import {createTodo} from "./todos.js";

addProj.addEventListener('click',function(){ 
    displayForm(dialogProj);
})

submitProj.addEventListener('click',function(event){ 
    event.preventDefault();
    createProjBtn();
    hideForm(dialogProj);
})

createTask.addEventListener('click',function(){ 
    displayForm(dialog);
})

submitForm.addEventListener('click',function(event){
    event.preventDefault();
    createTodo();
    hideForm(dialog);
}) 

closeForm.addEventListener('click',function(){
    hideForm(dialog);
})



//Note: Hiding a form does not reset it.
