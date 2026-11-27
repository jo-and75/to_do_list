//todos.js
const  title = document.getElementById("title");
const  description = document.getElementById("description");
const  due_date = document.getElementById("due_date");
const  priority = document.getElementById("priority");
const  category = document.getElementById("category");

const domElems = [title,description,due_date,priority,category];


const toDos= (function(){ 
    const todoList = [];  
    const keys = ["title","due_date","description","priority","category"];

    function getList(){ 
        return todoList;
    }  

    function getKeys(){
        return keys;
    }

    return {getList,getKeys}; 
})();  

const createTodo = function(){ 
    let list = todoList.getList()
    let keys = todoList.getKeys(); 
    let task = {}; 
    task.id = crypto.randomUUID;
    for (let i  = 0; i < keys.length; i++){  
        if(keys[i] == priority || keys[i] == category){ 
            //Add logic for selectedIndex
        }
        list[keys[i]] = domElems[i].textContent;

    }
}

