//form.js  
import { createProj } from "./todos.js";
export const dialog = document.getElementById("dialogTask"); 
export const createTask = document.getElementById("addTask");
export const closeForm = document.getElementById("close"); 
export const submitForm = document.getElementById("submit");
export const addProj = document.getElementById("addProj");
export const submitProj = document.getElementById("submitProj"); 
export const closeProj = document.getElementById("closeProj"); 
export const taskForm = document.getElementById("taskForm"); 
export const projForm = document.getElementById("projForm");

export const createProjBtn = function(){  
    const projList = document.getElementById("projects"); 
    const input = document.getElementById("name");  
    const btn = document.createElement("button");  
    const category = document.getElementById("category");
    const option = document.createElement("option");

    btn.textContent = input.value;
    projList.appendChild(btn);

    option.textContent = input.value;
    category.appendChild(option); 

    createProj(btn.textContent);

} // create project

export const displayForm = function(form){ 
    form.style.display = "grid"; 
} // display Form

export const hideForm = function(form){ 
    form.style.display = "none";
} // hide Form

