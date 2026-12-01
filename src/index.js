//index.js
import {closeForm, displayForm, hideForm, submitForm, createTask, addProj,dialog,submitProj} from "./form.js";  


addProj.addEventListener('click',function(){ 
    displayForm(dialogProj);
})

submitProj.addEventListener('click',function(event){ 
    event.preventDefault();
    hideForm(dialogProj);
})

createTask.addEventListener('click',function(){ 
    displayForm(dialog);
})

submitForm.addEventListener('click',function(event){
    event.preventDefault();
    hideForm(dialog);
}) 

closeForm.addEventListener('click',function(){
    hideForm(dialog);
})


