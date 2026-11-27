//index.js
import {closeForm, displayForm, hideForm, submitForm, createTask} from "./form.js";  


createTask.addEventListener('click',function(){ 
    displayForm();
})

submitForm.addEventListener('click',function(){
    hideForm();
}) 

closeForm.addEventListener('click',function(){
    hideForm();
})


