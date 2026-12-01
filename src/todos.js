//todos.js
const title = document.getElementById("title");
const description = document.getElementById("description");
const due_date = document.getElementById("due_date");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const sidebar = document.getElementById("sidebar");
const domElems = [title,description,due_date,priority];


export const toDos= (function(){ 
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
    let task = {}; 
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
} 

const addToList = function(list,task,category){ 
    const keys = list.getKeys(); 

    for (let i  = 0; i < keys.length; i++){ 
        if (keys[i] == desc){ 
            list.desc.push(task);
            return;
        } 
    } 
    list.category = [task];
}

const getValue = function (domObj){ 
    const selectedIdx = domObj.selectedIndex;
    return domObj.options[selectedIdx].value;
}

