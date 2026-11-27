//form.js  

const dialog = document.getElementById("dialog"); 
export const createTask = document.getElementById("addTask");
export const closeForm = document.getElementById("close"); 
export const submitForm = document.getElementById("submit");


export const displayForm = function(){ 
    dialog.style.display = "grid"; 
} 

export const hideForm = function(){ 
    dialog.style.display = "none";
} 

