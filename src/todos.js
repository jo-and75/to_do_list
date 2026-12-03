//todos.js
import {displayForm,dialog} from "./form.js"
export const title = document.getElementById("title");
export let editModeOn = false;
export let removedTask = {};
const description = document.getElementById("description");
const due_date = document.getElementById("date");
const priority = document.getElementById("priority");
const domElems = [title,description,due_date,priority];
const content = document.getElementById("content"); 
const categBtns = document.getElementById("projects"); 


categBtns.addEventListener('click', function(event){ 
    if(event.target.tagName === "BUTTON"){ // because event.target.tagName returns uppercase
        let tempVar = event.target.textContent;
        displayTasks(tempVar);
    } 
}) 

content.addEventListener('click', function(event){ 
    if (event.target.classList.contains("remBtns")){ 
        removeTask(event.target.getAttribute("data-idx"),event.target.getAttribute("data-category"));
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

const displayTasks = function(category){ 
    resetDOM();
    const obj = toDos.getList()[category]; 

    for (let i = 0; i < obj.length; i++){  
        const editBtn = document.createElement("button");
        const article = document.createElement("article");
        const removeBtn = document.createElement("button");
        const text = document.createElement("p");
        let hash = obj[i];
        for (let key in hash){  
            if (key == "id"){ 
                editBtn.setAttribute("data-id",hash[key]); 
                editBtn.setAttribute("data-category",category);
            } else if(key == "title"){ 
                text.textContent += hash[key];
            }
        }

        removeBtn.setAttribute("data-idx",i);
        removeBtn.setAttribute("data-category",category);

        text.classList.add("tasktxt");
        removeBtn.classList.add("remBtns"); 
        editBtn.classList.add("editTaskBtns");
        article.append(removeBtn,text,editBtn);
        content.appendChild(article);
    }
} 

const resetDOM = function(){ 
    content.innerHTML = "";
} 

const removeTask = function(idx,category){ 
    let removed = toDos.getList()[category].splice(idx,1); 
    displayTasks(category);
    console.log(removed); 
    return removed[0];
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
