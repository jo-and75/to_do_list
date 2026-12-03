//todos.js
import {displayForm,dialog} from "./form.js"
export const title = document.getElementById("title");
export let editModeOn = false;
export let removedTask = {};
const description = document.getElementById("description");
const due_date = document.getElementById("date");
const priority = document.getElementById("priority");
const domElems = [title,description,due_date,priority];
const categBtns = document.getElementById("projects"); 
const content = document.getElementById("taskList");
const categoryHeading = document.getElementById("categoryHeading");


categBtns.addEventListener('click', function(event){ 
    if(event.target.tagName === "BUTTON"){ // because event.target.tagName returns uppercase
        let tempVar = event.target.textContent;
        displayTasks(tempVar);
    } 
}) 

content.addEventListener('click', function(event){ 
    if (event.target.classList.contains("remBtns")){ 
        removeTask(event.target.getAttribute("data-idx"),event.target.getAttribute("data-category")); 
        displayTasks(event.target.getAttribute("data-category"));
    } else if (event.target.classList.contains("editTaskBtns")){ 
        editModeOn = true;
        editTask(event.target.getAttribute("data-id"),event.target.getAttribute("data-category"));
    }
})

const toDos= (function(){ 
    const todoList = {Inbox:[]};  

    function getList(){ 
        return todoList;
    }  

    function getKeys(){
        return Object.keys(todoList);
    }

    return {getList,getKeys}; 
})();  

export const createTodo = function(){ 
    editModeOn = false;
    removedTask = {};

    let task = {};  
    const category = document.getElementById("category");
    task.id = crypto.randomUUID();
    for (let i = 0; i < domElems.length; i++){  
        let key = domElems[i].name;
        if(key == "priority"){ 
            task[key] = getValue(domElems[i]);
        }else{ 
            task[key] = domElems[i].value;
        }
    } 
    addToList(toDos,task,getValue(category));
    displayTasks(getValue(category));
} 

const addToList = function(list,task,cat){ 
    const keys = list.getKeys(); 

    for (let i  = 0; i < keys.length; i++){  
        if (keys[i] == cat){ 
            list.getList()[cat].push(task);
            return;
        } 
    } 
}

const getValue = function (domObj){ 
    const selectedIdx = domObj.selectedIndex;
    return domObj.options[selectedIdx].value;
} 

const editTask = function(id,category){  
    const arr = toDos.getList()[category]; 
    let idx = 0;
    for (const hash of arr){  
        if (hash.id == id){ 
            populateFields(hash,category,idx);
        }
        idx++;
    }

}  

export const reAddTask = function(task){ 
    for (let i = 0; i < domElems.length; i++){ 
        domElems[i].value = task[domElems[i].name]; 
    } 
    const category = document.getElementById("category"); 
    category.value = task.category;
}

const populateFields = function(obj,categ,index){ 
    for (let i = 0; i < domElems.length; i++){ 
        domElems[i].value = obj[domElems[i].name]; 
    }
    const category = document.getElementById("category"); 
    category.value = categ; 
    removedTask = removeTask(index,categ); 
    removedTask.category = categ;
    displayForm(dialog);
}

const displayTasks = function(category) {
    resetDOM();
    const obj = toDos.getList()[category];
    categoryHeading.textContent = category;

    for (const task of obj) {
        const article = document.createElement("article");
        const heading = document.createElement("h3");
        const description = document.createElement("p");
        const date = document.createElement("span");
        const priority = document.createElement("span");
        const editBtn = document.createElement("button");
        const removeBtn = document.createElement("button");

        heading.textContent = task.title;
        description.textContent = task.description || "No description";
        date.textContent = task.date
            ? new Date(task.date + "T00:00:00").toLocaleDateString()
            : "No due date";

        priority.textContent = task.priority;

        editBtn.dataset.id = task.id;
        editBtn.dataset.category = category;

        removeBtn.dataset.idx = obj.indexOf(task);
        removeBtn.dataset.category = category;

        editBtn.classList.add("editTaskBtns");
        removeBtn.classList.add("remBtns");
        priority.classList.add("priority", task.priority.toLowerCase());

        const details = document.createElement("div");
        details.classList.add("taskDetails");
        details.append(date, priority);

        const actions = document.createElement("div");
        actions.classList.add("taskActions");
        actions.append(editBtn, removeBtn);

        article.append(heading, description, details, actions);
        content.appendChild(article);
    }
};


const resetDOM = function(){ 
    content.innerHTML = "";
} 

const removeTask = function(idx,category){ 
    let removed = toDos.getList()[category].splice(idx,1); 
    return removed[0]; // Keep the removed task temporarily so cancelling an edit can restore it.
} 

export const createProj = function (projName){ 
    const keys = toDos.getKeys(); 

    for (const k of keys){ 
        if (projName.toLowerCase() == k.toLowerCase()){ 
            alert("This project has already been created"); 
            return
        }
    } 
    toDos.getList()[projName] = [];
}
