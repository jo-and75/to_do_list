//form.js  

export const dialog = document.getElementById("dialogTask"); 
export const createTask = document.getElementById("addTask");
export const closeForm = document.getElementById("close"); 
export const submitForm = document.getElementById("submit");
export const addProj = document.getElementById("addProj");
export const submitProj = document.getElementById("submitProj");


export const displayForm = function(form){ 
    form.style.display = "grid"; 
} 

export const hideForm = function(form){ 
    form.style.display = "none";
} 

