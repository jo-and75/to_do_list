//todos.js
const title = document.getElementById("title");
const description = document.getElementById("description");
const due_date = document.getElementById("due_date");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const domElems = [title,description,due_date,priority];


const toDos= (function(){ 
    const todoList = {Inbox:[]};  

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
    let task = {}; 
    task.id = crypto.randomUUID;
    for (let i = 0; i < domElems.length; i++){  
        let key = domElems[i].name;
        if(key == "priority"){ 
            const selIdx = domElems[i].selectedIndex;
            task.key = domElems[i].options[selIdx].value;
        }else{ 
            task.key = domElems[i].value;
        }
    } 

    addToList(list,task,description.value)
   
} 

const addToList = function(list,task,desc){ 
    const keys = Object.keys(obj); 

    for (let i  = 0; i < keys.length; i++){ 
        if (keys[i] == desc){ 
            obj.desc.push(task);
            return;
        } 
    } 
    obj.desc = [task];
}

